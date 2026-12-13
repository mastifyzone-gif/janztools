import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  buildRobotsTxt,
  buildSitemapXml,
  injectSeoIntoHtml,
} from './src/utils/seoBuilder.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body || {};
      const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
      const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
      const topic = typeof body.topic === 'string' ? body.topic.trim().slice(0, 120) : 'General';
      const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5) {
        return res.status(400).json({ ok: false, error: 'Please provide a valid name, email, and message.' });
      }

      const submission = {
        id: Date.now().toString(36),
        name,
        email,
        topic,
        message,
        createdAt: new Date().toISOString(),
      };

      const dataDir = path.resolve(__dirname, 'data');
      const filePath = path.join(dataDir, 'contact-submissions.json');
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      let existing: unknown[] = [];
      if (fs.existsSync(filePath)) {
        try {
          const raw = fs.readFileSync(filePath, 'utf-8');
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) existing = parsed;
        } catch {
          existing = [];
        }
      }
      existing.unshift(submission);
      fs.writeFileSync(filePath, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');

      let emailed = false;
      const resendKey = process.env.RESEND_API_KEY;
      const recipient = process.env.CONTACT_EMAIL || 'contact.janzmedia@gmail.com';
      if (resendKey) {
        try {
          const emailRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: 'ClearKit Contact <onboarding@resend.dev>',
              to: [recipient],
              reply_to: email,
              subject: `[ClearKit] ${topic} from ${name}`,
              text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
            }),
          });
          emailed = emailRes.ok;
        } catch {
          emailed = false;
        }
      }

      return res.status(200).json({ ok: true, id: submission.id, emailed });
    } catch {
      return res.status(500).json({ ok: false, error: 'Unable to record message right now.' });
    }
  });

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(buildRobotsTxt(getBaseUrl(req)));
  });

  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml').send(buildSitemapXml(getBaseUrl(req)));
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const html = injectSeoIntoHtml(template, url, getBaseUrl(req));
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const templatePath = path.resolve(distDir, 'index.html');
    const notFoundPath = path.resolve(distDir, '404.html');
    const rawHtml = fs.existsSync(templatePath)
      ? fs.readFileSync(templatePath, 'utf-8')
      : '<!doctype html><html><body><div id="root"></div></body></html>';

    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      const cleanPath = (req.path || '/').replace(/\/+$/, '') || '/';
      if (cleanPath === '/' && fs.existsSync(templatePath)) {
        return res.status(200).type('html').sendFile(templatePath);
      }
      const preRenderedPath = path.resolve(distDir, `${cleanPath.replace(/^\/+/, '')}.html`);
      if (preRenderedPath.startsWith(distDir) && fs.existsSync(preRenderedPath)) {
        return res.status(200).type('html').sendFile(preRenderedPath);
      }
      if (fs.existsSync(notFoundPath)) {
        return res.status(404).type('html').sendFile(notFoundPath);
      }
      const html = injectSeoIntoHtml(rawHtml, req.originalUrl, getBaseUrl(req));
      return res.status(404).set({ 'Content-Type': 'text/html' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ClearKit server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

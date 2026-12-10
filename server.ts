import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  CATEGORIES,
  STATIC_PAGES,
  TOOLS_CATALOG,
  getCategoryBySlug,
  getStaticPageByPath,
  getToolBySlug,
} from './src/data/seoRoutes.ts';
import { US_GUIDES, getGuideBySlug } from './src/data/guidesData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function buildSeoHead(reqPath: string, baseUrl: string): {
  title: string;
  description: string;
  extraHead: string;
} {
  const cleanPath = reqPath.split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = `${baseUrl}${cleanPath === '/' ? '' : cleanPath}`;

  if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.replace('/tools/', '');
    const tool = getToolBySlug(slug);
    if (tool) {
      const cat = getCategoryBySlug(tool.category);
      const webAppSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.name,
        url: canonicalUrl,
        applicationCategory: tool.applicationCategory,
        operatingSystem: 'All',
        description: tool.seoDescription,
        inLanguage: 'en-US',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      };

      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          ...(cat
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: cat.shortLabel,
                  item: `${baseUrl}/category/${cat.slug}`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: cat ? 3 : 2,
            name: tool.shortName,
            item: canonicalUrl,
          },
        ],
      };

      const faqSchema =
        tool.faqs.length > 0
          ? {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: tool.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            }
          : null;

      return {
        title: tool.seoTitle,
        description: tool.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          `<meta name="keywords" content="${escapeHtml(tool.keywords.join(', '))}" />`,
          `<script type="application/ld+json">${JSON.stringify(webAppSchema)}</script>`,
          `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`,
          faqSchema
            ? `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`
            : '',
        ]
          .filter(Boolean)
          .join('\n    '),
      };
    }
  }

  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '');
    const cat = getCategoryBySlug(slug);
    if (cat) {
      const itemList = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: cat.name,
        description: cat.seoDescription,
        url: canonicalUrl,
      };
      return {
        title: cat.seoTitle,
        description: cat.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          `<script type="application/ld+json">${JSON.stringify(itemList)}</script>`,
        ].join('\n    '),
      };
    }
  }

  if (cleanPath === '/guides') {
    return {
      title: 'US Money, Tax & Utility Guides | ClearKit',
      description:
        'Practical guides explaining US mortgage rules, bi-weekly paychecks, 0% sales tax states, 4.0 GPA math, and US time zones.',
      extraHead: `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    };
  }

  if (cleanPath.startsWith('/guides/')) {
    const slug = cleanPath.replace('/guides/', '');
    const guide = getGuideBySlug(slug);
    if (guide) {
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.seoDescription,
        inLanguage: 'en-US',
        publisher: {
          '@type': 'Organization',
          name: 'ClearKit',
        },
      };
      return {
        title: guide.seoTitle,
        description: guide.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          `<script type="application/ld+json">${JSON.stringify(articleSchema)}</script>`,
        ].join('\n    '),
      };
    }
  }

  const staticPage = getStaticPageByPath(cleanPath);
  if (staticPage) {
    return {
      title: staticPage.seoTitle,
      description: staticPage.seoDescription,
      extraHead: `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    };
  }

  if (cleanPath === '/all-tools') {
    return {
      title: 'All 24 Free Daily Online Tools & Calculators Directory | ClearKit',
      description:
        'Browse all 24 free, fast-loading US calculators, unit converters, text utilities, and developer tools indexed by ClearKit.',
      extraHead: `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    };
  }

  const siteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ClearKit',
    url: baseUrl,
    description:
      'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards.',
    inLanguage: 'en-US',
  };

  return {
    title: 'ClearKit – Free Daily Online Tools & Calculators (US)',
    description:
      'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards. Instant results with zero sign-up.',
    extraHead: [
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      `<script type="application/ld+json">${JSON.stringify(siteSchema)}</script>`,
    ].join('\n    '),
  };
}

function injectSeoIntoHtml(html: string, reqPath: string, baseUrl: string): string {
  const { title, description, extraHead } = buildSeoHead(reqPath, baseUrl);
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace('<!--__SEO_HEAD__-->', extraHead);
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
      const recipient = process.env.CONTACT_EMAIL || 'mastifyzone@gmail.com';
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
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const urls = [
      { loc: baseUrl, priority: '1.0', changefreq: 'daily' },
      { loc: `${baseUrl}/all-tools`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${baseUrl}/guides`, priority: '0.85', changefreq: 'weekly' },
      ...CATEGORIES.map((c) => ({
        loc: `${baseUrl}/category/${c.slug}`,
        priority: '0.85',
        changefreq: 'weekly',
      })),
      ...TOOLS_CATALOG.map((t) => ({
        loc: `${baseUrl}/tools/${t.slug}`,
        priority: '0.95',
        changefreq: 'weekly',
      })),
      ...US_GUIDES.map((g) => ({
        loc: `${baseUrl}/guides/${g.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
      })),
      ...STATIC_PAGES.map((p) => ({
        loc: `${baseUrl}${p.path}`,
        priority: '0.6',
        changefreq: 'monthly',
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.type('application/xml').send(xml);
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
    const rawHtml = fs.existsSync(templatePath)
      ? fs.readFileSync(templatePath, 'utf-8')
      : '<!doctype html><html><body><div id="root"></div></body></html>';

    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      const html = injectSeoIntoHtml(rawHtml, req.originalUrl, getBaseUrl(req));
      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ClearKit server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

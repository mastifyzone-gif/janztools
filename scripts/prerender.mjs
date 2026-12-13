import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');

function resolveSiteUrl() {
  const envUrl = process.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
  if (envUrl) return envUrl;
  const cnamePath = path.join(rootDir, 'public', 'CNAME');
  if (fs.existsSync(cnamePath)) {
    const domain = fs.readFileSync(cnamePath, 'utf-8').trim();
    if (domain) return `https://${domain}`;
  }
  return 'https://clearkit.janztales.online';
}

function validateJsonLdBlocks(html, route) {
  const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let match;
  let count = 0;
  while ((match = regex.exec(html)) !== null) {
    count += 1;
    try {
      const parsed = JSON.parse(match[1]);
      if (!parsed['@context'] || !parsed['@type']) {
        throw new Error('Missing @context or @type');
      }
    } catch (err) {
      throw new Error(`Invalid JSON-LD on route ${route}: ${err.message}`);
    }
  }
  return count;
}

async function run() {
  const siteUrl = resolveSiteUrl();
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');

  const entryPath = path.join(distSsrDir, 'entry-server.js');
  const ssrModule = await import(pathToFileURL(entryPath).href);
  const { renderRouteToHtml, getAllSeoRoutes, buildSitemapXml, buildRobotsTxt, injectSeoIntoHtml } = ssrModule;

  const routes = getAllSeoRoutes();
  let schemaTotal = 0;

  for (const route of routes) {
    const appHtml = await renderRouteToHtml(route);
    if (!appHtml || !appHtml.includes('<h1')) {
      throw new Error(`SSR produced missing H1 for route: ${route}`);
    }
    const finalHtml = injectSeoIntoHtml(rawTemplate, route, siteUrl, appHtml);
    schemaTotal += validateJsonLdBlocks(finalHtml, route);

    if (route === '/') {
      fs.writeFileSync(templatePath, finalHtml, 'utf-8');
    } else {
      const targetHtmlPath = path.join(distDir, `${route.replace(/^\/+/, '')}.html`);
      fs.mkdirSync(path.dirname(targetHtmlPath), { recursive: true });
      fs.writeFileSync(targetHtmlPath, finalHtml, 'utf-8');
    }
  }

  // Generate 404.html with real Page Not Found UI + SPA JS bundle fallback + noindex meta
  const notFoundHtml = await renderRouteToHtml('/__not_found_404__');
  const final404 = injectSeoIntoHtml(rawTemplate, '/__not_found_404__', siteUrl, notFoundHtml);
  validateJsonLdBlocks(final404, '/404');
  fs.writeFileSync(path.join(distDir, '404.html'), final404, 'utf-8');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(siteUrl), 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf-8');
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');

  // Remove temporary SSR bundle output so dist-ssr never clutters the repo
  fs.rmSync(distSsrDir, { recursive: true, force: true });

  console.log(
    `[ClearKit Prerender] Rendered ${routes.length} static routes + 404.html + sitemap.xml + robots.txt for ${siteUrl} (${schemaTotal} validated JSON-LD blocks).`
  );
}

run().catch((err) => {
  console.error('[ClearKit Prerender Error]', err);
  process.exit(1);
});

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';
import {
  buildRobotsTxt,
  buildSitemapXml,
  getAllSeoRoutes,
  injectSeoIntoHtml,
} from './src/utils/seoBuilder.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/, creates 404.html SPA fallback, and when VITE_SITE_URL
      // is provided (e.g. GitHub Pages builds), pre-renders all 44 routes + sitemap.xml + robots.txt.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.resolve(distDir, 'index.html');
          const fallback404 = path.resolve(distDir, '404.html');
          if (fs.existsSync(indexHtmlPath)) {
            const rawTemplate = fs.readFileSync(indexHtmlPath, 'utf-8');
            fs.writeFileSync(fallback404, rawTemplate, 'utf-8');

            const siteUrl = process.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
            if (siteUrl) {
              const routes = getAllSeoRoutes();
              for (const route of routes) {
                const rendered = injectSeoIntoHtml(rawTemplate, route, siteUrl, true);
                if (route === '/') {
                  fs.writeFileSync(indexHtmlPath, rendered, 'utf-8');
                } else {
                  const targetHtmlPath = path.join(distDir, `${route.replace(/^\/+/, '')}.html`);
                  fs.mkdirSync(path.dirname(targetHtmlPath), {recursive: true});
                  fs.writeFileSync(targetHtmlPath, rendered, 'utf-8');
                }
              }
              fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(siteUrl), 'utf-8');
              fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf-8');
              fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');
            }
          }
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

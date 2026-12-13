import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ isSsrBuild }) => {
  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [
      react(),
      tailwindcss(),
      ...(!isSsrBuild
        ? [
            {
              name: 'copy-unbundled-src-assets',
              apply: 'build' as const,
              closeBundle(error?: Error): void {
                if (error) return;
                const distDir = path.resolve(__dirname, 'dist');
                const srcAssets = path.resolve(__dirname, 'src/assets');
                const distAssets = path.resolve(distDir, 'src/assets');
                if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
                  fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
                }
              },
            },
          ]
        : []),
    ],
    build: isSsrBuild
      ? undefined
      : {
          rolldownOptions: {
            output: {
              manualChunks(id) {
                if (
                  id.includes('/node_modules/react/') ||
                  id.includes('/node_modules/react-dom/') ||
                  id.includes('/node_modules/scheduler/')
                ) {
                  return 'vendor-react';
                }
                if (
                  id.includes('/src/data/seoRoutes.ts') ||
                  id.includes('/src/data/extraToolsCatalog.ts')
                ) {
                  return 'tools-catalog';
                }
              },
            },
          },
        },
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

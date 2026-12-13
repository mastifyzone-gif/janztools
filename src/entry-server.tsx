import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import App from './App';
import { getAllSeoRoutes, buildRobotsTxt, buildSitemapXml, injectSeoIntoHtml } from './utils/seoBuilder';

export { getAllSeoRoutes, buildRobotsTxt, buildSitemapXml, injectSeoIntoHtml };

export function renderRouteToHtml(routePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let settled = false;

    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      },
    });

    writable.on('finish', () => {
      if (!settled) {
        settled = true;
        resolve(Buffer.concat(chunks).toString('utf8'));
      }
    });

    const { pipe, abort } = renderToPipeableStream(<App initialPath={routePath} />, {
      onAllReady() {
        pipe(writable);
      },
      onShellError(err) {
        if (!settled) {
          settled = true;
          reject(err);
        }
      },
      onError(err) {
        if (!settled) {
          settled = true;
          abort();
          reject(err);
        }
      },
    });
  });
}

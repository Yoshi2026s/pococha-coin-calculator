// 確認用の静的サーバー。リポジトリ直下を配信する（公開版と同じく index.html が入口）。
// 使い方: npm run serve（PORT=8081 npm run serve でポート変更、HOST=0.0.0.0 で同じ LAN の iPhone から確認）
import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('./', import.meta.url)));
const contentTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.ico', 'image/x-icon'],
]);

export function createDevServer() {
  return createServer(async (request, response) => {
    try {
      const { pathname } = new URL(request.url, 'http://localhost');
      const path = decodeURIComponent(pathname);
      const file = await realpath(resolve(root, path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1)));
      const location = relative(root, file);
      if (isAbsolute(location) || location === '..' || location.startsWith('..' + sep) || location.split(sep).some((part) => part.startsWith('.'))) {
        response.writeHead(404).end();
        return;
      }
      const body = await readFile(file);
      response.writeHead(200, {
        'Content-Type': contentTypes.get(extname(file)) ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
        'Content-Length': body.length,
      }).end(body);
    } catch (error) {
      response.writeHead(error instanceof URIError ? 400 : 404).end();
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 8080);
  const host = process.env.HOST ?? '127.0.0.1';
  createDevServer().listen(port, host, () => {
    console.log(`http://${host === '0.0.0.0' ? 'localhost' : host}:${port}/`);
  });
}

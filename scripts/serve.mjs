// npm run serve  -> serves out/ the way GitHub Pages does (base path, trailing slashes, 404.html).
// Usage: node scripts/serve.mjs [port]   (NEXT_PUBLIC_BASE_PATH = the base path used at build time)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'out');
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const PORT = Number(process.argv[2] || 3000);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.ico': 'image/x-icon',
};

export function createServer() {
  return http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (BASE && p === BASE) { res.writeHead(301, { Location: BASE + '/' }); return res.end(); }
    if (BASE && !p.startsWith(BASE + '/')) return send404(res);
    p = p.slice(BASE.length);
    let file = path.join(ROOT, p);
    if (!file.startsWith(ROOT)) return send404(res);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(301, { Location: BASE + p + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    if (!fs.existsSync(file)) return send404(res);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
}

function send404(res) {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(path.join(ROOT, '404.html')));
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  createServer().listen(PORT, () => console.log(`out/ on http://localhost:${PORT}${BASE}/`));
}

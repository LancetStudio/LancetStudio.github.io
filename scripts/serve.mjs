import http from 'node:http';
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const port = Number(process.env.PORT || 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535.');
const realRoot = await fs.realpath(dist);
const redirects = JSON.parse(await fs.readFile(path.join(root, 'src/redirects.json'), 'utf8'));
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.pdf': 'application/pdf', '.zip': 'application/zip', '.gpx': 'application/gpx+xml'
};
const inside = (file) => file.startsWith(realRoot + path.sep);

async function safeFile(relative) {
  const candidate = path.resolve(dist, relative);
  if (!candidate.startsWith(dist + path.sep)) return null;
  try {
    const real = await fs.realpath(candidate);
    if (!inside(real)) return null;
    let current = dist;
    for (const part of relative.split('/')) { current = path.join(current, part); if ((await fs.lstat(current)).isSymbolicLink()) return null; }
    const stat = await fs.stat(real);
    return stat.isFile() && stat.size <= 25 * 1024 * 1024 ? { file: real, stat } : null;
  } catch (error) { if (['ENOENT', 'ENOTDIR', 'EACCES'].includes(error.code)) return null; throw error; }
}

async function sendFile(request, response, entry, status) {
  let contentType = mime[path.extname(entry.file).toLowerCase()] || 'application/octet-stream';
  if (/\.(?:png|jpe?g|webp|gif)$/i.test(entry.file)) {
    const handle = await fs.open(entry.file, 'r');
    try {
      const bytes = Buffer.alloc(12);
      const { bytesRead } = await handle.read(bytes, 0, bytes.length, 0);
      if (bytesRead >= 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') contentType = 'image/webp';
      else if (bytesRead >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) contentType = 'image/png';
      else if (bytesRead >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) contentType = 'image/jpeg';
      else if (bytesRead >= 6 && /^GIF8[79]a$/.test(bytes.toString('ascii', 0, 6))) contentType = 'image/gif';
    } finally { await handle.close(); }
  }
  response.writeHead(status, {
    'Content-Type': contentType,
    'Content-Length': entry.stat.size, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN',
    'Cache-Control': 'no-store', ...(process.env.PREVIEW === '1' ? { 'X-Robots-Tag': 'noindex, nofollow' } : {})
  });
  if (request.method === 'HEAD') return response.end();
  await pipeline(createReadStream(entry.file), response);
}

const server = http.createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }); return response.end(); }
    const raw = (request.url || '').split('?')[0];
    if (!raw.startsWith('/') || raw.startsWith('//') || /%2f|%5c/i.test(raw)) { response.writeHead(400); return response.end('Invalid path'); }
    let pathname;
    try { pathname = decodeURIComponent(raw); } catch { response.writeHead(400); return response.end('Invalid path'); }
    if (pathname.includes('\0') || pathname.includes('\\') || pathname.split('/').some((part) => part === '.' || part === '..')) { response.writeHead(400); return response.end('Invalid path'); }
    const search = request.url.slice(raw.length);
    if (redirects[pathname]) { response.writeHead(301, { Location: redirects[pathname] + search }); return response.end(); }
    let relative = pathname.slice(1);
    if (pathname.endsWith('/')) relative += 'index.html';
    let entry = await safeFile(relative);
    if (!entry && !path.extname(pathname) && !pathname.endsWith('/')) {
      entry = await safeFile(relative + '/index.html');
      if (entry) { response.writeHead(301, { Location: raw + '/' + search }); return response.end(); }
    }
    if (entry) return await sendFile(request, response, entry, 200);
    const notFound = await safeFile('404.html');
    if (notFound) return await sendFile(request, response, notFound, 404);
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); response.end(request.method === 'HEAD' ? undefined : 'Page not found');
  } catch (error) {
    if (!response.headersSent) { response.writeHead(500); response.end('Preview server error'); }
    else response.destroy();
    console.error('Preview request failed:', error.code || error.name);
  }
});
server.listen(port, '127.0.0.1', () => console.log(`Preview: http://127.0.0.1:${port}`));
server.on('error', (error) => { console.error(`Preview server failed: ${error.code || error.name}`); process.exitCode = 1; });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());

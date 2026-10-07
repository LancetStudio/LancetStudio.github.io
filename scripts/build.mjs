import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src');
const destination = path.join(root, 'dist');
const preview = process.env.PREVIEW === '1';
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const pagePath = (value) => typeof value === 'string' && /^\/(?:[A-Za-z0-9_-]+\/)*$/.test(value);
const inside = (base, candidate) => candidate.startsWith(base + path.sep);
function imageMime(buffer) {
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) return 'image/jpeg';
  if (buffer.length >= 6 && /^GIF8[79]a$/.test(buffer.toString('ascii', 0, 6))) return 'image/gif';
  return null;
}

function siteOrigin() {
  const url = new URL(process.env.SITE_URL || 'https://lancet.studio');
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/') throw new Error('SITE_URL must be an HTTP(S) origin without path, credentials, query or fragment.');
  return url.origin;
}

async function readSource(relative) {
  if (typeof relative !== 'string' || relative.includes('\\') || path.isAbsolute(relative)) throw new Error('Invalid source filename.');
  const file = path.resolve(source, relative);
  if (!inside(source, file) || relative.split('/').some((segment) => segment === '.' || segment === '..')) throw new Error('Source filename escapes src/.');
  const real = await fs.realpath(file);
  if (!inside(source, real)) throw new Error('Source symlink escapes src/.');
  return fs.readFile(file, 'utf8');
}

async function main() {
  const origin = siteOrigin();
  const pages = JSON.parse(await fs.readFile(path.join(source, 'pages.json'), 'utf8'));
  const redirects = JSON.parse(await fs.readFile(path.join(source, 'redirects.json'), 'utf8'));
  const layout = await fs.readFile(path.join(source, 'layout.html'), 'utf8');
  if (!Array.isArray(pages) || !pages.length) throw new Error('pages.json must contain a nonempty array.');
  if (!redirects || typeof redirects !== 'object' || Array.isArray(redirects)) throw new Error('redirects.json must contain a mapping.');
  for (const placeholder of ['{{HEAD}}', '{{BODY_CLASS}}', '{{CONTENT}}']) if (layout.split(placeholder).length !== 2) throw new Error(`Layout must contain ${placeholder} exactly once.`);
  const paths = new Set();
  for (const page of pages) {
    if (!page || !pagePath(page.path) || paths.has(page.path)) throw new Error('Page paths must be safe, unique and end in a slash.');
    if (typeof page.bodyClass !== 'string' || typeof page.title !== 'string') throw new Error(`Invalid page metadata: ${page.path}`);
    if (page.lastmod && (typeof page.lastmod !== 'string' || !Number.isFinite(Date.parse(page.lastmod)))) throw new Error(`Invalid lastmod: ${page.path}`);
    paths.add(page.path);
  }
  if (!paths.has('/')) throw new Error('The homepage is missing.');
  for (const [from, to] of Object.entries(redirects)) {
    if (!pagePath(from) || !pagePath(to) || paths.has(from) || from === to) throw new Error(`Invalid redirect: ${from}`);
    const visited = new Set([from]);
    let target = to;
    while (redirects[target]) { if (visited.has(target)) throw new Error(`Redirect loop: ${from}`); visited.add(target); target = redirects[target]; }
    if (!paths.has(target)) throw new Error(`Redirect target is missing: ${from}`);
  }
  const stage = await fs.mkdtemp(path.join(root, '.dist-build-'));
  let backup = null, installed = false, assetCount = 0;
  const written = new Set();
  const contentTypeHeaders = [];
  const write = async (relative, content) => {
    const file = path.resolve(stage, relative);
    if (!inside(stage, file) || written.has(relative)) throw new Error(`Output collision or unsafe path: ${relative}`);
    if (Buffer.byteLength(content) > 25 * 1024 * 1024) throw new Error(`Output exceeds 25 MiB: ${relative}`);
    written.add(relative);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, content);
  };
  const copyPublic = async (directory, relative = '') => {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const original = path.join(directory, entry.name);
      const target = relative ? relative + '/' + entry.name : entry.name;
      if (entry.isSymbolicLink()) throw new Error(`Public symlinks are not allowed: ${target}`);
      if (entry.isDirectory()) await copyPublic(original, target);
      else if (entry.isFile()) {
        const buffer = await fs.readFile(original);
        const actualMime = imageMime(buffer);
        const extensionMime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' }[path.extname(target).toLowerCase()];
        if (actualMime && actualMime !== extensionMime) contentTypeHeaders.push(`/${target}\n  Content-Type: ${actualMime}\n`);
        await write(target, buffer); assetCount++;
      }
      else throw new Error(`Unsupported public file: ${target}`);
    }
  };
  const compose = (head, bodyClass, content) => layout.replace('{{HEAD}}', () => head + (preview ? '\n<meta name="robots" content="noindex,nofollow">' : '')).replace('{{BODY_CLASS}}', () => escape(bodyClass)).replace('{{CONTENT}}', () => content);
  try {
    await copyPublic(path.join(root, 'public'));
    for (const page of pages) {
      const [head, content] = await Promise.all([readSource(page.head), readSource(page.content)]);
      await write(page.path.slice(1) + 'index.html', compose(head, page.bodyClass, content));
    }
    const sitemapEntries = pages.map((page) => `  <url><loc>${escape(origin + page.path)}</loc>${page.lastmod ? `<lastmod>${escape(page.lastmod)}</lastmod>` : ''}</url>`).join('\n');
    await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`);
    await write('robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
    await write('404.html', compose('<title>页面未找到 · Lancet Studio</title>\n<meta name="robots" content="noindex">', 'ls-not-found', '<section class="ls-section"><div class="ls-container"><h1>页面未找到 / Page not found</h1><p><a href="/">返回首页 / Back to home</a></p></div></section>'));
    const lines = Object.entries(redirects).map(([from, to]) => `${from} ${to} 301`);
    try { const feed = await readSource('feed.xml'); await write('rss.xml', feed); lines.push('/rss/ /rss.xml 200'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    await write('_redirects', lines.join('\n') + '\n');
    await write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n${preview ? '  X-Robots-Tag: noindex, nofollow\n' : ''}/assets/*\n  Cache-Control: public, max-age=86400\n/content/*\n  Cache-Control: public, max-age=86400\n/public/*\n  Cache-Control: public, max-age=86400\n${contentTypeHeaders.join('')}`);
    try {
      const stat = await fs.lstat(destination);
      if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error('dist/ must be a regular directory.');
      backup = await fs.mkdtemp(path.join(root, '.dist-old-'));
      await fs.rmdir(backup);
      await fs.rename(destination, backup);
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    try { await fs.rename(stage, destination); installed = true; }
    catch (error) { if (backup) { await fs.rename(backup, destination); backup = null; } throw error; }
    if (backup) { await fs.rm(backup, { recursive: true, force: true }); backup = null; }
    console.log(`Built ${pages.length} pages and ${assetCount} assets${preview ? ' (preview, noindex)' : ''}.`);
  } finally {
    if (!installed) await fs.rm(stage, { recursive: true, force: true });
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });

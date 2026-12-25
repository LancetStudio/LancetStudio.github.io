import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const source = path.join(root, 'src');
const customDomain = (process.env.CUSTOM_DOMAIN || '').trim().toLowerCase();
const defaultOrigin = customDomain ? `https://${customDomain}` : 'https://lancetstudio.github.io';
const origin = new URL((process.env.SITE_URL || '').trim() || defaultOrigin).origin;

const failures = [];
const fail = (message) => failures.push(message);
const digest = (buffer) => createHash('sha256').update(buffer).digest('hex');

function imageMime(buffer) {
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) return 'image/jpeg';
  if (buffer.length >= 6 && /^GIF8[79]a$/.test(buffer.toString('ascii', 0, 6))) return 'image/gif';
  return null;
}

async function walk(directory, base = directory) {
  const found = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) { fail(`Symlink is not allowed: ${path.relative(root, file)}`); continue; }
    if (entry.isDirectory()) found.push(...await walk(file, base));
    else if (entry.isFile()) {
      const stat = await fs.stat(file);
      if (stat.size > 25 * 1024 * 1024) fail(`File exceeds 25 MiB: ${path.relative(root, file)}`);
      found.push({ file, relative: path.relative(base, file).split(path.sep).join('/') });
    } else fail(`Unsupported file type: ${path.relative(root, file)}`);
  }
  return found;
}

function decodeEntities(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, (entity) => {
    const names = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>' };
    if (names[entity.toLowerCase()]) return names[entity.toLowerCase()];
    const number = entity[2].toLowerCase() === 'x' ? parseInt(entity.slice(3, -1), 16) : parseInt(entity.slice(2, -1), 10);
    return number <= 0x10ffff ? String.fromCodePoint(number) : entity;
  });
}

function parseHTML(html) {
  const tags = [], raw = [], ids = new Set(), duplicateIds = new Set();
  let position = 0;
  while (position < html.length) {
    const start = html.indexOf('<', position);
    if (start < 0) break;
    if (html.startsWith('<!--', start)) { const end = html.indexOf('-->', start + 4); position = end < 0 ? html.length : end + 3; continue; }
    let end = start + 1, quote = '';
    for (; end < html.length; end++) {
      const character = html[end];
      if (quote) { if (character === quote) quote = ''; }
      else if (character === '"' || character === "'") quote = character;
      else if (character === '>') break;
    }
    const token = html.slice(start + 1, end);
    const nameMatch = /^\s*([a-z][\w:-]*)\b/i.exec(token);
    position = end + 1;
    if (!nameMatch) continue;
    const name = nameMatch[1].toLowerCase(), attributes = {};
    const attributesText = token.slice(nameMatch[0].length);
    const attributePattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    for (const match of attributesText.matchAll(attributePattern)) attributes[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '');
    const tag = { name, attributes };
    tags.push(tag);
    if (attributes.id) { if (ids.has(attributes.id)) duplicateIds.add(attributes.id); ids.add(attributes.id); }
    if (name === 'script' || name === 'style') {
      const closePattern = new RegExp(`</${name}\\s*>`, 'ig');
      closePattern.lastIndex = position;
      const close = closePattern.exec(html);
      raw.push({ ...tag, text: html.slice(position, close ? close.index : html.length) });
      position = close ? closePattern.lastIndex : html.length;
    }
  }
  return { tags, raw, ids, duplicateIds };
}

function cssURLs(css) {
  const cleaned = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const urls = [];
  for (const match of cleaned.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi)) urls.push(match[1] ?? match[2] ?? match[3].trim());
  for (const match of cleaned.matchAll(/@import\s+(?:"([^"]*)"|'([^']*)')/gi)) urls.push(match[1] ?? match[2]);
  return urls;
}

function srcsetURLs(value) {
  const result = [];
  let index = 0;
  while (index < value.length) {
    while (/[\s,]/.test(value[index] || '') && index < value.length) index++;
    const start = index;
    while (index < value.length && !/\s/.test(value[index])) index++;
    let url = value.slice(start, index);
    if (!/^data:/i.test(url)) url = url.replace(/,+$/, '');
    if (url) result.push(url);
    while (index < value.length && value[index] !== ',') index++;
    index++;
  }
  return result;
}

function balancedObject(text, start) {
  let depth = 0, quote = '', escaped = false, lineComment = false, blockComment = false;
  for (let index = start; index < text.length; index++) {
    const char = text[index], next = text[index + 1];
    if (lineComment) { if (char === '\n') lineComment = false; continue; }
    if (blockComment) { if (char === '*' && next === '/') { blockComment = false; index++; } continue; }
    if (quote) { if (escaped) escaped = false; else if (char === '\\') escaped = true; else if (char === quote) quote = ''; continue; }
    if (char === '/' && next === '/') { lineComment = true; index++; continue; }
    if (char === '/' && next === '*') { blockComment = true; index++; continue; }
    if (char === '"' || char === "'" || char === '`') { quote = char; continue; }
    if (char === '{') depth++;
    if (char === '}' && --depth === 0) return text.slice(start, index + 1);
  }
  throw new Error('Unclosed translation object');
}

function translationKeys(script) {
  const declaration = /\b(?:const|let|var)\s+translations\s*=\s*\{/.exec(script);
  if (!declaration) return null;
  const object = balancedObject(script, declaration.index + declaration[0].lastIndexOf('{'));
  const languages = {};
  for (const language of ['zh', 'en']) {
    const match = new RegExp(`\\b${language}\\s*:\\s*\\{`).exec(object);
    if (!match) throw new Error(`Missing ${language} translation object`);
    const languageObject = balancedObject(object, match.index + match[0].lastIndexOf('{'));
    languages[language] = new Set([...languageObject.matchAll(/^\s*([A-Za-z_$][\w$]*)\s*:/gm)].map((entry) => entry[1]));
  }
  return languages;
}

async function main() {
  const pages = JSON.parse(await fs.readFile(path.join(source, 'pages.json'), 'utf8'));
  const productCards = (await fs.readFile(path.join(source, 'product-cards.html'), 'utf8')).trim();
  const archiveCards = productCards.replaceAll('<h3>', '<h2>').replaceAll('</h3>', '</h2>');
  const redirects = JSON.parse(await fs.readFile(path.join(source, 'redirects.json'), 'utf8'));
  const files = await walk(dist);
  const fileMap = new Map(files.map((entry) => ['/' + entry.relative, entry]));
  const htmlMap = new Map();
  const texts = new Map();
  const translationScripts = [];

  if (!fileMap.has('/.nojekyll')) fail('Missing .nojekyll for GitHub Pages.');
  if (!fileMap.has('/404.html')) fail('Missing 404.html.');
  if (!fileMap.has('/sitemap.xml')) fail('Missing sitemap.xml.');
  if (!fileMap.has('/robots.txt')) fail('Missing robots.txt.');
  if (!fileMap.has('/rss.xml')) fail('Missing rss.xml.');

  for (const entry of files) {
    if (/\.(?:png|jpe?g|webp|gif)$/i.test(entry.relative)) {
      const buf = await fs.readFile(entry.file);
      const actualMime = imageMime(buf);
      const extMime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' }[path.extname(entry.relative).toLowerCase()];
      if (!actualMime) fail(`Unrecognized image format in ${entry.relative}`);
      else if (extMime && actualMime !== extMime) fail(`Image MIME mismatch in ${entry.relative}: ${actualMime}`);
    }
    if (/\.(?:html?|css|js|mjs|svg|json|xml|txt)$/i.test(entry.relative)) {
      const text = await fs.readFile(entry.file, 'utf8');
      texts.set(entry.relative, text);
      if (/\.html?$/.test(entry.relative)) htmlMap.set('/' + entry.relative, parseHTML(text));
      if (/\.m?js$/.test(entry.relative)) translationScripts.push({ file: entry.relative, text });
      if (/\{\{(?:ORIGIN|HEAD|BODY_CLASS|CONTENT|PRODUCT_CARDS|BSA_WECHAT_CODE)\}\}/.test(text)) fail(`Unresolved template marker in ${entry.relative}`);
      if (/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----|\b[a-f\d]{24}:[a-f\d]{64}\b|\bAKIA[0-9A-Z]{16}\b/i.test(text)) fail(`Possible credential in ${entry.relative}`);
      if (/\/ghost\/api\/|\/\.ghost(?:\/|\b)|(?:cdn|unpkg)\.[^\s"']*\/[^\s"']*(?:ghost|portal)|ghost\.io\/.*(?:api|portal)|data-(?:ghost|key)\s*=|ghost-signup|ghost-members|members-signup|(?:portal|sodo|member-attribution|ghost-stats)(?:\.min)?\.js/i.test(text)) fail(`Ghost runtime dependency in ${entry.relative}`);
      if (/(?:api[_-]?key|access[_-]?token|client[_-]?secret)\s*[:=]\s*["'][A-Za-z0-9_:/+.-]{24,}["']/i.test(text)) fail(`Possible hard-coded secret in ${entry.relative}`);
    }
  }

  const resolvedFile = (pathname) => {
    let clean;
    try { clean = decodeURIComponent(pathname); } catch { return null; }
    if (clean.includes('\0') || clean.includes('\\') || clean.split('/').some((part) => part === '.' || part === '..')) return null;
    if (clean === '/rss/') clean = '/rss.xml';
    const seen = new Set();
    while (redirects[clean]) { if (seen.has(clean)) return null; seen.add(clean); clean = redirects[clean]; }
    if (clean.endsWith('/')) clean += 'index.html';
    return fileMap.has(clean) ? clean : null;
  };

  let localReferences = 0;
  const checkReference = (reference, basePath, label, checkFragment = true) => {
    if (!reference || /^(?:data|mailto|tel|sms|blob):/i.test(reference)) return;
    if (/^javascript:/i.test(reference)) { fail(`JavaScript URL in ${label}`); return; }
    let target;
    try { target = new URL(reference, new URL(basePath, origin)); } catch { fail(`Malformed URL in ${label}`); return; }
    if (target.origin !== origin) return;
    localReferences++;
    const resolved = resolvedFile(target.pathname);
    if (!resolved) { fail(`Missing local target ${target.pathname} from ${label}`); return; }
    if (checkFragment && target.hash && target.hash !== '#') {
      let fragment;
      try { fragment = decodeURIComponent(target.hash.slice(1)); } catch { fail(`Malformed fragment in ${label}`); return; }
      const parsed = htmlMap.get(resolved);
      if (parsed && !parsed.ids.has(fragment)) fail(`Missing ID #${fragment} in ${resolved}, referenced by ${label}`);
      else if (/\.svg$/i.test(resolved)) {
        const svg = texts.get(resolved.slice(1));
        const svgIds = svg ? parseHTML(svg).ids : new Set();
        if (!svgIds.has(fragment)) fail(`Missing SVG ID #${fragment} in ${resolved}, referenced by ${label}`);
      }
    }
  };

  const i18nKeys = new Set();
  for (const [file, parsed] of htmlMap) {
    const basePath = file.replace(/index\.html$/, '');
    if (parsed.duplicateIds.size) fail(`Duplicate IDs in ${file}: ${[...parsed.duplicateIds].join(', ')}`);
    if (parsed.tags.filter((tag) => tag.name === 'main').length !== 1) fail(`Expected one main element in ${file}`);
    if (parsed.tags.some((tag) => tag.name === 'base')) fail(`Unexpected base element in ${file}`);
    for (const tag of parsed.tags) {
      const attributes = tag.attributes;
      for (const attribute of ['href', 'src', 'poster', 'action', 'data-i18n-src-zh', 'data-i18n-src-en']) {
        if (attributes[attribute]) checkReference(attributes[attribute], basePath, `${file} ${tag.name}[${attribute}]`);
      }
      if (tag.name === 'meta' && /^(?:og:image(?::url|:secure_url)?|twitter:image(?::src)?|msapplication-tileimage)$/i.test(attributes.property || attributes.name || '')) {
        checkReference(attributes.content, basePath, `${file} meta image`, false);
      }
      for (const attribute of ['srcset', 'imagesrcset']) {
        if (attributes[attribute]) for (const reference of srcsetURLs(attributes[attribute])) checkReference(reference, basePath, `${file} ${attribute}`, false);
      }
      if (attributes.style) for (const reference of cssURLs(attributes.style)) checkReference(reference, basePath, `${file} style`);
      for (const attribute of ['data-i18n', 'data-nav-i18n', 'data-i18n-alt', 'data-i18n-aria-label', 'data-i18n-title', 'data-i18n-placeholder']) {
        if (attributes[attribute]) i18nKeys.add(attributes[attribute]);
      }
    }
    for (const raw of parsed.raw) {
      if (raw.name === 'style') for (const reference of cssURLs(raw.text)) checkReference(reference, basePath, `${file} inline style`);
      if (raw.name === 'script' && raw.attributes.type === 'application/ld+json') {
        try {
          const visitJson = (node) => {
            if (typeof node === 'string' && node.startsWith(origin + '/')) checkReference(node, basePath, `${file} JSON-LD`, false);
            else if (Array.isArray(node)) node.forEach(visitJson);
            else if (node && typeof node === 'object') Object.values(node).forEach(visitJson);
          };
          visitJson(JSON.parse(raw.text));
        } catch { fail(`Invalid JSON-LD in ${file}`); }
      }
      if (raw.name === 'script' && !raw.attributes.src && (!raw.attributes.type || /^(?:text|application)\/javascript$|^module$/.test(raw.attributes.type))) {
        try { execFileSync(process.execPath, ['--check', '--input-type=' + (raw.attributes.type === 'module' ? 'module' : 'commonjs')], { input: raw.text, stdio: ['pipe', 'pipe', 'pipe'] }); }
        catch { fail(`Inline JavaScript syntax error in ${file}`); }
        translationScripts.push({ file, text: raw.text });
      }
    }
  }

  for (const [file, text] of texts) {
    if (/\.css$/i.test(file)) for (const reference of cssURLs(text)) checkReference(reference, '/' + file, `${file} CSS`);
    if (file === 'llms.txt' || file === 'llms-full.txt') {
      for (const match of text.matchAll(/https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'*+,;=%-]+/g)) {
        const cleaned = match[0].replace(/[.,;:!?)]+$/, '');
        if (cleaned.startsWith(origin + '/')) checkReference(cleaned, '/', `${file} link`, false);
      }
    }
  }

  const codePath = 'assets/images/bsa-wechat-code.jpg';
  const codeVersion = digest(await fs.readFile(path.join(dist, codePath))).slice(0, 12);
  for (const page of pages) {
    const output = page.path + 'index.html';
    const entry = fileMap.get(output);
    if (!entry) { fail(`Page was not built: ${page.path}`); continue; }
    const html = texts.get(output.slice(1));
    for (const field of ['content', 'head']) {
      const original = (await fs.readFile(path.join(source, page[field]), 'utf8'))
        .replaceAll('{{PRODUCT_CARDS}}', () => page.path === '/' ? productCards : archiveCards).replaceAll('{{ORIGIN}}', origin)
        .replaceAll('{{BSA_WECHAT_CODE}}', `/${codePath}?v=${codeVersion}`);
      if (!html.includes(original)) fail(`Captured ${field} changed or missing: ${page.path}`);
    }
    if (!htmlMap.get(output).tags.some((tag) => tag.name === 'body' && tag.attributes.class === page.bodyClass)) fail(`Body classes changed: ${page.path}`);
  }

  // A missing product can otherwise pass link validation if its entry was also omitted.
  const products = pages.filter(page => page.bodyClass.split(' ').includes('ls-product-page'));
  for (const file of fileMap.keys()) {
    const slug = /^\/assets\/images\/([a-z0-9]+)-social-card\.png$/.exec(file)?.[1];
    if (slug && !products.some(page => page.path === `/product/${slug}/`)) fail(`Missing product page for ${file}`);
  }
  for (const {path: route} of products) {
    if (!productCards.includes(`href="${route}"`)) fail(`Missing product card: ${route}`);
    if (!texts.get('rss.xml')?.includes(`<link>${origin}${route}</link>`)) fail(`Missing product in RSS: ${route}`);
    for (const index of ['index.html', 'product/index.html', 'tag/chan-pin/index.html', 'author/siwei_li/index.html']) {
      const html = texts.get(index) || '';
      const [content, footer] = html.split('<footer class="ls-footer">');
      if (!content.includes(index === 'index.html' ? productCards : archiveCards) || !footer?.includes(`href="${route}"`)) fail(`Missing product entry for ${route} in ${index}`);
    }
  }

  for (const [from, to] of Object.entries(redirects)) {
    if (!resolvedFile(to)) fail(`Redirect target does not exist: ${from} -> ${to}`);
    if (!fileMap.has(from + 'index.html')) fail(`Static redirect page missing for GitHub Pages: ${from}index.html`);
  }

  for (const entry of await walk(path.join(root, 'public'))) {
    const output = fileMap.get('/' + entry.relative);
    if (!output || digest(await fs.readFile(entry.file)) !== digest(await fs.readFile(output.file))) fail(`Public asset changed or missing: ${entry.relative}`);
  }

  for (const entry of [...await walk(source), ...await walk(path.join(root, 'scripts'))]) {
    if (!/\.(?:html?|css|m?js|py|json|xml|txt)$/i.test(entry.file)) continue;
    const text = await fs.readFile(entry.file, 'utf8');
    if (/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----|\b[a-f\d]{24}:[a-f\d]{64}\b|\bAKIA[0-9A-Z]{16}\b/i.test(text)) fail(`Possible credential in ${path.relative(root, entry.file)}`);
    if (/(?:api[_-]?key|access[_-]?token|client[_-]?secret)\s*[:=]\s*["'][A-Za-z0-9_:/+.-]{24,}["']/i.test(text)) fail(`Possible hard-coded secret in ${path.relative(root, entry.file)}`);
  }

  const allTranslationKeys = { zh: new Set(), en: new Set() };
  for (const script of translationScripts) {
    try {
      const keys = translationKeys(script.text);
      if (!keys) continue;
      for (const language of ['zh', 'en']) for (const key of keys[language]) allTranslationKeys[language].add(key);
      for (const language of ['zh', 'en']) for (const key of keys[language]) if (!keys[language === 'zh' ? 'en' : 'zh'].has(key)) fail(`Translation key ${key} has no matching language in ${script.file}`);
    } catch (error) { fail(`Cannot validate translations in ${script.file}: ${error.message}`); }
  }
  for (const key of i18nKeys) {
    for (const language of ['zh', 'en']) if (!allTranslationKeys[language].has(key)) fail(`No ${language} translation for HTML key ${key}`);
  }

  const syntaxFiles = [...files.filter((entry) => /\.m?js$/.test(entry.relative)), ...await walk(path.join(root, 'scripts'))];
  for (const entry of syntaxFiles) {
    try {
      if (/\.m?js$/.test(entry.file)) execFileSync(process.execPath, ['--check', entry.file], { stdio: ['ignore', 'pipe', 'pipe'] });
    } catch { fail(`Syntax error: ${path.relative(root, entry.file)}`); }
  }

  if (failures.length) {
    for (const failure of [...new Set(failures)]) console.error('ERROR:', failure);
    throw new Error(`${new Set(failures).size} validation error(s)`);
  }
  console.log(`Validated ${pages.length} pages, ${files.length} files, ${localReferences} local links/assets, ${i18nKeys.size} bilingual keys (${origin}).`);
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });

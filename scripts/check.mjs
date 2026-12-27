// Checks the built site. Usage: node scripts/check.mjs [dist]
// Links, anchors, legacy URLs, page basics, and strings that should never be public.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';

const dist = resolve(process.argv[2] ?? 'dist');
const ORIGIN = 'https://gazaka.com';

const LEGACY = [
  '/',
  '/#about',
  '/#projects',
  '/#journey',
  '/#writing',
  '/cv',
  '/blog',
  '/blog/life-3-0',
  '/blog/why-this-site-exists',
  '/blog/write-it-down-or-learn-it-twice',
  '/Gareth-Southern-CV.pdf',
];

const PRIVATE = [
  /\blocalhost\b/i,
  /\b127\.\d+\.\d+\.\d+\b/,
  /\b10\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/,
  /\b192\.168\.\d{1,3}\.\d{1,3}\b/,
  /\b172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}\b/,
  /\b100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b/,
  /\/home\//,
  /\b[\w-]+\.local\b/i,
];

const TEXT = new Set(['.html', '.xml', '.js', '.css', '.txt', '.json', '.svg', '.webmanifest']);

if (!existsSync(join(dist, 'index.html'))) {
  console.error(`No built site at ${dist}. Run npm run build first.`);
  process.exit(1);
}

const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

const files = readdirSync(dist, { recursive: true })
  .map((f) => join(dist, f))
  .filter((f) => statSync(f).isFile());

const decode = (s) =>
  s
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

/** Every opening tag, with attributes. Good enough for the HTML Astro emits. */
function parseTags(html) {
  const tags = [];
  for (const [, name, raw] of html.matchAll(/<([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi)) {
    const attrs = {};
    for (const [, key, dq, sq, bare] of raw.matchAll(
      /([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
    ))
      attrs[key.toLowerCase()] = decode(dq ?? sq ?? bare ?? '');
    tags.push({ name: name.toLowerCase(), attrs });
  }
  return tags;
}

/** Same lookup as nginx: the file itself, then its index.html. */
function fileFor(pathname) {
  let path;
  try {
    path = join(dist, decodeURIComponent(pathname));
  } catch {
    return null;
  }
  for (const f of [path, join(path, 'index.html')])
    if (existsSync(f) && statSync(f).isFile()) return f;
  return null;
}

const pages = new Map();
// Games in play/ are finished files with their own rules, not pages of this site.
const isGame = (f) => relative(dist, f).startsWith('play/');
for (const file of files.filter((f) => f.endsWith('.html') && !isGame(f))) {
  const html = readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const markup = html.replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1</$2>');
  const tags = parseTags(markup);
  const ids = tags.flatMap(({ attrs }) => (attrs.id ? [attrs.id] : []));
  const url = '/' + relative(dist, file).replace(/(^|\/)index\.html$/, '');
  pages.set(file, { html, markup, tags, ids, url });
}

function checkLink(where, href, base) {
  let url;
  try {
    url = new URL(href, ORIGIN + base);
  } catch {
    return fail(where, `malformed URL "${href}"`);
  }
  if (url.origin !== ORIGIN) return;
  const file = fileFor(url.pathname);
  if (!file) return fail(where, `broken link ${href}`);
  const page = pages.get(file);
  const anchor = decodeURIComponent(url.hash.slice(1));
  if (anchor && anchor !== 'top' && page && !page.ids.includes(anchor))
    fail(where, `no element with that id: ${href}`);
}

for (const url of LEGACY) checkLink('legacy URL', url, '/');

for (const { html, markup, tags, ids, url } of pages.values()) {
  const all = (name) => tags.filter((t) => t.name === name);

  for (const { name, attrs } of tags) {
    if (url === '/404.html' && attrs.rel === 'canonical') continue; // served at whatever URL was missing
    for (const key of ['href', 'src', 'poster'])
      if (attrs[key] !== undefined) checkLink(url, attrs[key], url);
    for (const key of ['srcset', 'imagesrcset'])
      for (const part of (attrs[key] ?? '').split(/,\s+/).filter(Boolean))
        checkLink(url, part.trim().split(/\s+/)[0], url);
    if (name === 'meta' && attrs.property === 'og:image') checkLink(url, attrs.content, url);
    if (name === 'a' && attrs.href === '') fail(url, 'link with an empty href');
    if (name === 'img' && attrs.alt === undefined) fail(url, `img without alt: ${attrs.src}`);
    for (const key of Object.keys(attrs))
      if (/^on[a-z]+$/.test(key)) fail(url, `${key} attribute, which the CSP blocks`);
  }

  // The CSP has no 'unsafe-inline' for scripts. Data blocks such as JSON-LD are fine.
  for (const { attrs } of all('script'))
    if (attrs.src === undefined && (!attrs.type || /module|javascript/.test(attrs.type)))
      fail(url, 'inline script, which the CSP blocks');

  const levels = tags.flatMap(({ name }) => (/^h[1-6]$/.test(name) ? [Number(name[1])] : []));
  const h1s = levels.filter((l) => l === 1).length;
  if (h1s !== 1) fail(url, `${h1s} h1 elements, expected 1`);
  levels.forEach((level, i) => {
    if (level > (levels[i - 1] ?? 0) + 1) fail(url, `heading jumps from h${levels[i - 1] ?? 0} to h${level}`);
  });

  if (!/<title>\s*[^<\s]/i.test(markup)) fail(url, 'no title');
  if (!all('meta').some((t) => t.attrs.name === 'description' && t.attrs.content?.trim()))
    fail(url, 'no meta description');
  if (!all('link').some((t) => t.attrs.rel === 'canonical' && t.attrs.href)) fail(url, 'no canonical');
  if (!all('html')[0]?.attrs.lang) fail(url, 'no lang on html');

  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) fail(url, `duplicate id "${id}"`);
}

for (const file of files) {
  if (!TEXT.has(extname(file))) continue;
  const name = relative(dist, file);
  const text = readFileSync(file, 'utf8');

  if (file.endsWith('.css'))
    for (const [, ref] of text.matchAll(/url\(["']?([^"')]+)["']?\)/g))
      if (!/^(data:|#|%23)/.test(ref)) checkLink(name, ref, '/' + name);
  if (file.endsWith('.xml'))
    for (const [, loc] of text.matchAll(/<(?:loc|link)>([^<]+)</g)) checkLink(name, decode(loc), '/');

  const scannable = text.replace(/\sd="[^"]*"/g, ''); // SVG path data can look like an IP
  for (const pattern of PRIVATE) {
    const hit = scannable.match(pattern);
    if (hit) fail(name, `private-looking string "${hit[0]}"`);
  }
}

if (problems.length) {
  const unique = [...new Set(problems)];
  console.error(unique.join('\n'));
  console.error(`\n${unique.length} problem(s) across ${pages.size} pages.`);
  process.exit(1);
}
console.log(`${pages.size} pages, ${files.length} files: all good.`);

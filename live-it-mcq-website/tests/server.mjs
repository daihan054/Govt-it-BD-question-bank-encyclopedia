import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const BASE_PATH = '/Govt-it-BD-question-bank-encyclopedia';
export const LEGACY_PREFIX = '/__legacy';
export const REPO = resolve(fileURLToPath(new URL('../..', import.meta.url)));

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff': 'font/woff',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf', '.map': 'application/json', '.pdf': 'application/pdf',
  '.wasm': 'application/wasm',
};
const COMPRESS = /^(text\/|application\/(json|javascript|wasm)|image\/svg|font\/(ttf|otf))/;

function arg(name) {
  const i = process.argv.indexOf('--' + name);
  return i > 0 ? process.argv[i + 1] : undefined;
}

export function siteDir() {
  return resolve(arg('site') || process.env.SITE_DIR || join(REPO, '_site'));
}

/* a build of the old app (scripts/build_site.py), served at BASE_PATH + LEGACY_PREFIX for the old-vs-new checks */
export function legacyDir() {
  const dir = arg('legacy') || process.env.LEGACY_DIR;
  return dir ? resolve(dir) : null;
}

export function port() {
  return Number(arg('port') || process.env.PORT || 8775);
}

export function startServer({ site = siteDir(), legacy = legacyDir(), port: p = port(), host = '127.0.0.1' } = {}) {
  if (!existsSync(join(site, 'index.html'))) throw new Error(`no built site at ${site} (set SITE_DIR)`);
  if (legacy && !existsSync(join(legacy, 'index.html'))) throw new Error(`no legacy build at ${legacy} (LEGACY_DIR)`);
  const cache = new Map();

  const file = path => {
    try { return statSync(path).isFile() ? path : null; } catch { return null; }
  };

  const send = (req, res, status, path, extra = {}) => {
    const type = TYPES[extname(path).toLowerCase()] || 'application/octet-stream';
    let body = readFileSync(path);
    const headers = { 'Content-Type': type, 'Cache-Control': 'max-age=600', ...extra };
    if (COMPRESS.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] || '') && body.length > 512) {
      const key = path + ':' + statSync(path).mtimeMs;
      if (!cache.has(key)) cache.set(key, gzipSync(body));
      body = cache.get(key);
      headers['Content-Encoding'] = 'gzip';
      headers.Vary = 'Accept-Encoding';
    }
    headers['Content-Length'] = body.length;
    res.writeHead(status, headers);
    res.end(req.method === 'HEAD' ? undefined : body);
  };

  const notFound = (req, res) => {
    const page = file(join(site, '404.html'));
    if (page) return send(req, res, 404, page);
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404');
  };

  const server = createServer((req, res) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return notFound(req, res); }
    if (pathname === '/' || pathname === BASE_PATH) {
      res.writeHead(301, { Location: BASE_PATH + '/' });
      return res.end();
    }
    if (!pathname.startsWith(BASE_PATH + '/')) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('404: outside the site');
    }
    let root = site, sub = pathname.slice(BASE_PATH.length);
    if (legacy && (sub === LEGACY_PREFIX || sub.startsWith(LEGACY_PREFIX + '/'))) {
      root = legacy;
      sub = sub.slice(LEGACY_PREFIX.length) || '/';
    }
    const rel = normalize(sub);
    const abs = join(root, rel);
    if (abs !== root && !abs.startsWith(root + sep)) return notFound(req, res);
    let isDir = false;
    try { isDir = statSync(abs).isDirectory(); } catch { /* missing */ }
    if (isDir && !pathname.endsWith('/')) {
      const q = req.url.indexOf('?');
      res.writeHead(301, { Location: pathname + '/' + (q >= 0 ? req.url.slice(q) : '') });
      return res.end();
    }
    const hit = isDir ? file(join(abs, 'index.html')) : file(abs) || file(abs + '.html');
    return hit ? send(req, res, 200, hit) : notFound(req, res);
  });

  return new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(p, host, () => ok(server));
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = siteDir();
  const legacy = legacyDir();
  startServer({ site, legacy }).then(() => {
    console.log(`serving ${site} at http://127.0.0.1:${port()}${BASE_PATH}/`);
    if (legacy) console.log(`serving the legacy app ${legacy} at http://127.0.0.1:${port()}${BASE_PATH}${LEGACY_PREFIX}/`);
  }, e => { console.error(e.message); process.exit(1); });
}

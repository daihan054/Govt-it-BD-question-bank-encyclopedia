import type { DataIndex } from '../../data/types';
import { getMode } from '../../lib/uiMode';
import { hnPath, sgPath, v3McqRead, v3WRead, vvPath } from '../../lib/v3paths';

/* Links inside hand notes, suggestion packs and viva write-ups. The documents link to other Markdown files of the repo
   (/repo/<folder>/<file>.md) and to their own headings (#slug). The site serves no .md file, and the Markdown renderer
   only keeps http(s) and /repo/ links, so: a link to a document the site shows becomes an absolute link to its page,
   a heading link becomes an absolute link to this page plus #slug (LongMarkdown catches both clicks and stays in the
   app), and a link to a file the site does not serve becomes its plain text. Pure: no React. */

/* SHA-1 hex of a UTF-8 string: notes.py names a viva write-up sha1("vv|<file stem>")[:12] */
export function sha1hex(text: string): string {
  const bytes = Array.from(new TextEncoder().encode(text));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (bitLen >>> (i * 8)) & 0xff);
  let [a0, b0, c0, d0, e0] = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
  const w = new Array<number>(80);
  const rol = (x: number, n: number) => (x << n) | (x >>> (32 - n));
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = (bytes[off + 4 * i] << 24) | (bytes[off + 4 * i + 1] << 16) | (bytes[off + 4 * i + 2] << 8) | bytes[off + 4 * i + 3];
    }
    for (let i = 16; i < 80; i++) w[i] = rol(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    let [a, b, c, d, e] = [a0, b0, c0, d0, e0];
    for (let i = 0; i < 80; i++) {
      const [f, k] = i < 20 ? [(b & c) | (~b & d), 0x5a827999] : i < 40 ? [b ^ c ^ d, 0x6ed9eba1]
        : i < 60 ? [(b & c) | (b & d) | (c & d), 0x8f1bbcdc] : [b ^ c ^ d, 0xca62c1d6];
      const t = (rol(a, 5) + f + e + k + w[i]) | 0;
      [e, d, c, b, a] = [d, c, rol(b, 30), a, t];
    }
    [a0, b0, c0, d0, e0] = [(a0 + a) | 0, (b0 + b) | 0, (c0 + c) | 0, (d0 + d) | 0, (e0 + e) | 0];
  }
  return [a0, b0, c0, d0, e0].map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

/* the docs were written with %20 and sometimes %2520 (encoded twice): decode until it stops changing */
function decodeAll(s: string): string {
  let cur = s;
  for (let i = 0; i < 3; i++) {
    let next: string;
    try { next = decodeURIComponent(cur); } catch { return cur; }
    if (next === cur) return cur;
    cur = next;
  }
  return cur;
}

/* on a /v4 page a document's links open the /v4 twin (the route mirror toV4 of lib/v4paths.ts, for the paths built here:
   /hn, /sg, /vv and /v3/...; v4paths itself stays out of this module so it stays out of the shared bundle) */
const inMode = (to: string): string => (getMode() === 'v4' ? '/v4' + to.replace(/^\/v3(?=\/|$)/, '') : to);

const REPO = /^\/?repo\//;
const MD = /\.md$/i;

/* where a /repo/ link of a document goes on the site: a path (its page), null (not served: show the text only) or
   undefined (a served file, e.g. an image or a scan: keep the link) */
export function repoLinkTarget(href: string, index: DataIndex): string | null | undefined {
  if (!REPO.test(href)) return undefined;
  const path = decodeAll(href.replace(REPO, '')).split('#')[0];
  const segs = path.split('/').filter(Boolean);
  const last = segs[segs.length - 1] || '';
  const isMd = MD.test(last);
  if (!isMd && /\.[a-z0-9]{2,5}$/i.test(last)) return undefined;
  const stem = last.replace(MD, '');
  const [top] = segs;
  if (top === 'hand-note' && isMd) {
    const hits = index.handnotes.flatMap((g, gi) => g.docs.filter(d => d.topic === stem).map(d => ({ g, gi, d })));
    /* a note at the top of hand-note/ is in the first group; one in a sub folder in a later group */
    const hit = segs.length === 2 ? hits.find(h => h.gi === 0) ?? hits[0] : hits.find(h => h.gi > 0) ?? hits[0];
    return hit ? hnPath(hit.g.id, hit.d.id) : null;
  }
  if (top === 'Suggestion' && segs.length >= 2) {
    const job = index.suggestions.find(s => s.title === segs[1]);
    return job ? sgPath(job.id) : null;
  }
  if (top === 'viva-experience' && isMd) {
    const id = sha1hex(`vv|${stem}`).slice(0, 12);
    return index.viva.items.some(v => v.id === id) ? vvPath(id) : null;
  }
  const written = segs.some(s => /^written/i.test(s)), mcq = segs.some(s => /^mcq/i.test(s));
  if (written || mcq) {
    if (!isMd) return written ? v3WRead() : v3McqRead();
    if (written && index.written.topics.some(t => t.topic === stem)) return v3WRead(stem);
    if (mcq && index.mcq.topics.some(t => t.topic === stem)) return v3McqRead(stem);
  }
  return null;
}

/* GitHub's heading anchors: lower case, punctuation dropped (letters, marks and digits of any script kept), spaces to - */
export function slugify(text: string): string {
  return text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');
}

const loose = (s: string) => s.replace(/-+/g, '-').replace(/^-|-$/g, '');

/* the heading a #anchor points at, by the headings' text in page order (GitHub numbers repeats -1, -2); -1 if none.
   Hand-written tables of contents often drop a doubled dash ('a--b' written 'a-b'), so that matches too. */
export function matchHeading(anchor: string, headings: string[]): number {
  const want = decodeAll(anchor.replace(/^#/, '')).normalize('NFC').toLowerCase();
  const seen = new Map<string, number>();
  const slugs = headings.map(h => {
    const s = slugify(h.normalize('NFC'));
    const n = seen.get(s);
    seen.set(s, n === undefined ? 0 : n + 1);
    return n === undefined ? s : `${s}-${n + 1}`;
  });
  const exact = slugs.indexOf(want);
  if (exact >= 0) return exact;
  const w = loose(want);
  return w ? slugs.findIndex(s => loose(s) === w) : -1;
}

/* where a document's links point: `here` is this page's absolute URL (origin + base + path); null on native */
export interface LinkHere {
  site: string; /* origin + base, e.g. https://x.github.io/repo */
  path: string; /* this page's path inside the app, e.g. /hn/topic/abc */
}

const LINK = /(!?)\[((?:[^[\]\n]|\[[^[\]\n]*\])*)\]\(\s*<?([^)\s>]+)>?(\s+"[^"\n]*")?\s*\)/g;
const FENCE = /^\s*(```|~~~)/;

/* rewrites a document's repo and heading links (outside code fences) as described above */
export function rewriteDocLinks(text: string, index: DataIndex | undefined, here: LinkHere | null): string {
  if (!index || !/\]\(\s*<?(#|\/?repo\/)/.test(text)) return text;
  let fence = false;
  return text.split('\n').map(line => {
    if (FENCE.test(line)) { fence = !fence; return line; }
    if (fence || !line.includes('](')) return line;
    return line.replace(LINK, (all, bang: string, label: string, href: string) => {
      if (bang) return all;
      if (href.startsWith('#')) return here ? `[${label}](${here.site}${here.path}${href})` : label;
      const to = repoLinkTarget(href, index);
      if (to === undefined) return all;
      return to && here ? `[${label}](${here.site}${inMode(to)})` : label;
    });
  }).join('\n');
}

/* a click on a rewritten link: the app path to open, or the anchor to scroll to on this page; null = leave it alone */
export function inAppTarget(href: string, here: LinkHere): { path: string } | { anchor: string } | null {
  if (!href.startsWith(here.site + '/')) return null;
  const rest = href.slice(here.site.length);
  const hash = rest.indexOf('#');
  const path = hash >= 0 ? rest.slice(0, hash) : rest;
  if (path.startsWith('/repo/') || path.startsWith('/data/')) return null;
  if (hash >= 0 && decodeAll(path) === decodeAll(here.path)) return { anchor: rest.slice(hash + 1) };
  return { path: rest };
}

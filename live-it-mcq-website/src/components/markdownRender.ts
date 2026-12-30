import katex from 'katex';
import { Marked } from 'marked';

export type ImageSizes = Record<string, [number, number]>;

const esc = (s: string) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const REPO = /^\/?repo\//;
const MATH = /(```[\s\S]*?```|`[^`\n]*`)|\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\n\\])+?)\$/g;
/* in a document a $ is often money ($235, $0.24), a jQuery call ($.ajax) or a parser's end marker ($ E + id $): there,
   inline maths must not start or end with a space and its closing $ must not come before a digit (as Pandoc reads it) */
const DOC_MATH = /(```[\s\S]*?```|`[^`\n]*`)|\$\$([\s\S]+?)\$\$|\$(?![\s$])((?:\\.|[^$\n\\`])+?)(?<!\s)\$(?!\d)/g;
const cache = new Map<string, Marked>();

/* Documents (hand notes, suggestions, viva write-ups) use a few plain HTML tags: tables (with rowspan), line breaks in
   table cells, sub- and superscripts, bold and underline. Each such tag is rebuilt from its name (and a numeric
   rowspan / colspan), never copied; every other tag and all text stay escaped. Questions keep all raw HTML as text. */
const DOC_TAGS = new Set(['table', 'thead', 'tbody', 'tr', 'th', 'td', 'br', 'sub', 'sup', 'strong', 'u']);
const TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[a-zA-Z][\w-]*(?:\s*=\s*(?:"[^"<>]*"|'[^'<>]*'|[^\s"'<>=`]+))?)*)\s*\/?>/g;
const SPAN = /\b(rowspan|colspan)\s*=\s*(["']?)([1-9]\d{0,2})\2(?=[\s/]|$)/gi;
/* text between the tags: escaped, but an entity the author wrote (&amp;, &#8594;) is kept as one */
const escText = (s: string) => esc(s).replace(/&amp;(#\d{1,7}|#x[0-9a-f]{1,6}|[a-z][a-z0-9]{1,31});/gi, '&$1;');

function docHtml(raw: string): string {
  let out = '', last = 0;
  for (const m of raw.matchAll(TAG)) {
    const name = m[2].toLowerCase();
    if (!DOC_TAGS.has(name)) continue;
    out += escText(raw.slice(last, m.index));
    last = m.index + m[0].length;
    if (m[1]) out += name === 'br' ? '' : `</${name}>`;
    else {
      const spans = name === 'td' || name === 'th' ? [...m[3].matchAll(SPAN)].map(a => ` ${a[1].toLowerCase()}="${a[3]}"`).join('') : '';
      out += `<${name}${spans}>`;
    }
  }
  return out + escText(raw.slice(last));
}

function parser(repoBase: string, sizes?: ImageSizes, doc = false): Marked {
  const key = (doc ? 'doc:' : '') + repoBase;
  const hit = !sizes && cache.get(key);
  if (hit) return hit;
  const fix = (href: string) => (REPO.test(href) ? repoBase + href.replace(REPO, '') : href);
  const marked = new Marked({
    gfm: true,
    renderer: {
      html: token => (doc ? docHtml(token.text) : esc(token.text)),
      link(token) {
        const inner = this.parser.parseInline(token.tokens);
        return /^(https?:|\/?repo\/)/i.test(token.href)
          ? `<a href="${esc(fix(token.href))}" target="_blank" rel="noopener noreferrer">${inner}</a>` : inner;
      },
      image(token) {
        if (!/^(\/?repo\/|https?:)/.test(token.href)) return esc(token.text);
        const size = sizes?.[token.href.replace(/^\//, '')];
        const dims = size ? ` width="${size[0]}" height="${size[1]}"` : '';
        return `<img src="${esc(fix(token.href))}" alt="${esc(token.text)}" loading="lazy" decoding="async"${dims}>`;
      },
    },
  });
  if (!sizes) cache.set(key, marked);
  return marked;
}

export function renderMarkdown(text: string, repoBase: string, sizes?: ImageSizes, doc = false): string {
  const math: string[] = [];
  const nonce = 'M' + Math.random().toString(36).slice(2, 10) + 'x';
  const safe = String(text).replace(doc ? DOC_MATH : MATH, (_m, code: string | undefined, block: string | undefined, one: string | undefined) => {
    if (code) return code;
    math.push(katex.renderToString((block || one)!, { throwOnError: false, displayMode: !!block }));
    return `@@${nonce}${math.length - 1}@@`;
  });
  const html = parser(repoBase, sizes, doc).parse(safe, { async: false }) as string;
  const slot = new RegExp(`@@${nonce}(\\d+)@@`, 'g');
  return html.replace(/<[^>]*>/g, tag => tag.replace(slot, '')).replace(slot, (_m, i: string) => math[+i]);
}

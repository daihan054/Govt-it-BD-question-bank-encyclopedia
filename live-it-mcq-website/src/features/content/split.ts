/* splits at headings outside code fences, into pieces of about `size` characters */
export function splitMarkdown(text: string, size = 8000): string[] {
  const lines = text.split('\n');
  const out: string[] = [];
  let cur: string[] = [], len = 0, fence = false, math = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (!fence && (line.match(/\$\$/g) || []).length % 2 === 1) math = !math;
    if (!fence && !math && len >= size && /^#{1,6}\s/.test(line)) {
      out.push(cur.join('\n'));
      cur = [];
      len = 0;
    }
    cur.push(line);
    len += line.length + 1;
  }
  if (cur.length) out.push(cur.join('\n'));
  return out;
}

/* the document's own first heading repeats the page title: drop it */
export function withoutTitle(body: string, title: string): string {
  const m = /^\s*#[ \t]+(.+?)[ \t#]*(\n|$)/.exec(body);
  return m && m[1].trim() === title.trim() ? body.slice(m[0].length) : body;
}

/* HTML comments (<!-- TOC START -->) are notes for the repo's editors; the renderer would show them as text */
export function stripComments(text: string): string {
  if (!text.includes('<!--')) return text;
  return text.split(/(^\s*(?:```|~~~)[\s\S]*?^\s*(?:```|~~~)[^\n]*$)/m).map((chunk, i) => (i % 2 ? chunk : chunk.replace(/<!--[\s\S]*?-->/g, ''))).join('');
}

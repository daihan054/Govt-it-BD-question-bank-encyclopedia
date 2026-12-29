/* The page H1 is the document's title; a document's own top-level headings (# ...) become level 2, outside code fences,
   so a v4 page keeps exactly one H1. The heading text (and so its #anchor) is unchanged. Pure. */
export function demoteH1(text: string): string {
  if (!/^#[ \t]/m.test(text)) return text;
  let fence = false;
  return text.split('\n').map(line => {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; return line; }
    return !fence && /^#[ \t]/.test(line) ? '#' + line : line;
  }).join('\n');
}

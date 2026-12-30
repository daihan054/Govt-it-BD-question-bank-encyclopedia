/* A hand note split into its chapter parts: each level-2 heading (## ...) outside code fences starts one subtopic, which
   gets its own row on the note's page and its own reading page (like Written Reading mode: subject > subtopic). The text
   before the first subtopic, minus its own table of contents (the rows replace it), is the note's intro. A "Table of
   Contents" part is dropped. Pure (unit tested in sections.test.ts). */

export interface NotePart {
  /* the heading text without the trailing "(MCQ, Written)" counts */
  title: string;
  /* the counts from a "(2, 10)" heading suffix: MCQ and written questions asked; null when the heading has none */
  counts: { mcq: number; written: number } | null;
  /* the part's text under its heading */
  body: string;
}

export interface SplitNote {
  intro: string;
  parts: NotePart[];
}

const FENCE = /^\s*(```|~~~)/;
const H2 = /^##[ \t]+(.+?)[ \t#]*$/;
const COUNTS = /\s*\((\d+),\s*(\d+)\)\s*$/;
const TOC_TITLE = /^(table of contents|contents|toc)$/i;
/* a list line that is only an in-page link: "1. [Binary Search](#binary-search)" */
const TOC_LINE = /^\s*(?:[-*+]|\d+[.)])\s+\[[^\]]*\]\(#[^)]*\)\s*$/;
const HEADING = /^#{1,6}[ \t]/;

function cleanIntro(lines: string[]): string {
  const kept = lines.filter(l => !TOC_LINE.test(l) && !/^\s*<!--.*-->\s*$/.test(l) && !/^\s*\*\*Table of Contents\*\*/i.test(l)
    && !/^\s*(---+|\*\*\*+|___+)\s*$/.test(l));
  /* a heading left with nothing under it (its TOC list was removed) goes too */
  const out: string[] = [];
  for (let i = 0; i < kept.length; i++) {
    if (HEADING.test(kept[i])) {
      let j = i + 1;
      while (j < kept.length && !kept[j].trim()) j++;
      if (j >= kept.length || HEADING.test(kept[j])) continue;
    }
    out.push(kept[i]);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function splitNote(text: string): SplitNote {
  const lines = text.split('\n');
  const intro: string[] = [];
  const parts: { heading: string; lines: string[] }[] = [];
  let fence = false;
  for (const line of lines) {
    if (FENCE.test(line)) fence = !fence;
    const h = !fence && H2.exec(line);
    if (h) parts.push({ heading: h[1].trim(), lines: [] });
    else if (parts.length) parts[parts.length - 1].lines.push(line);
    else intro.push(line);
  }
  return {
    intro: cleanIntro(intro),
    parts: parts.filter(p => !TOC_TITLE.test(p.heading.replace(/[*_`]/g, '').trim())).map(p => {
      const c = COUNTS.exec(p.heading);
      return {
        title: c ? p.heading.slice(0, c.index).trim() : p.heading,
        counts: c ? { mcq: Number(c[1]), written: Number(c[2]) } : null,
        body: p.lines.join('\n').replace(/\n+\s*(---+|\*\*\*+|___+)\s*\n*$/, '\n').trim(),
      };
    }),
  };
}

/* a part's own headings (### and deeper) move up one level, outside code fences, so the page goes H1 (the part's title)
   > H2 > H3 with no gap */
export function promote(text: string): string {
  let fence = false;
  return text.split('\n').map(line => {
    if (FENCE.test(line)) { fence = !fence; return line; }
    return !fence && /^#{3,6}[ \t]/.test(line) ? line.slice(1) : line;
  }).join('\n');
}

/* A subtopic name for matching a note's part to a bank subtopic: Markdown marks, case, "&" vs "and", punctuation and
   spacing do not count. */
export function normName(s: string): string {
  return s.normalize('NFKC').toLowerCase().replace(/[*_`]/g, '').replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

/* previous-year questions per normalised subtopic name of one subject */
export type SubCounts = Map<string, number>;

export function subCounts(subs: { sub: string; n: number }[]): SubCounts {
  const out: SubCounts = new Map();
  for (const s of subs) {
    const k = normName(s.sub);
    out.set(k, (out.get(k) ?? 0) + s.n);
  }
  return out;
}

export interface Asked {
  mcq: number;
  written: number;
  /* true when at least one number comes from the bank */
  live: boolean;
}

/* The questions asked in exams for a part: a part named like a bank subtopic of the note's subject gets that
   subtopic's live previous-year count for each kind (MCQ, written) the bank has under that name. A kind with no
   same-named subtopic keeps the number typed in the heading ("(MCQ, Written)"), or 0. A part with no match at all
   keeps its typed counts, or none. */
export function askedOf(part: NotePart, mcq: SubCounts | undefined, written: SubCounts | undefined): Asked | null {
  const k = normName(part.title);
  const m = mcq?.get(k), w = written?.get(k);
  if (m === undefined && w === undefined) return part.counts ? { ...part.counts, live: false } : null;
  return { mcq: m ?? part.counts?.mcq ?? 0, written: w ?? part.counts?.written ?? 0, live: true };
}

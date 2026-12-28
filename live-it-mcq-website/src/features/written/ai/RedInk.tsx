import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Button } from '@/components/Button';
import { Row } from '@/components/Row';
import { Txt } from '@/components/Txt';
import { inkRect, marginSide } from '@/lib/aiGrade';
import type { RedInk as Ink } from '@/lib/aiTypes';
import { toJpeg } from './images';

/* The examiner's red ink over the candidate's page. The photo is never changed: it is shown as it was sent, with an
   SVG overlay for the marks and plain text for the comments. "Download image" draws both onto a new canvas. */

export const INK = '#d0021b';
const HAND = '"Segoe Print","Bradley Hand","Comic Sans MS",cursive,NotoSansBengali_400Regular,"Noto Sans Bengali",sans-serif';
const NOTE_WIDTH = 0.3;

interface Shape { d: string; key: string }
interface Glyph { x: number; y: number; size: number; text: string; key: string }
export interface Note { x: number; y: number; width: number; font: number; lines: string[]; text: string; key: string }
export interface InkLayout { shapes: Shape[]; glyphs: Glyph[]; notes: Note[]; stroke: number }

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

function wave(x0: number, x1: number, y: number, amp: number, len: number): string {
  let d = `M${x0.toFixed(1)} ${y.toFixed(1)}`;
  let up = true;
  for (let x = x0; x < x1; x += len) {
    const nx = Math.min(x1, x + len);
    d += ` Q${((x + nx) / 2).toFixed(1)} ${(y + (up ? -amp : amp)).toFixed(1)} ${nx.toFixed(1)} ${y.toFixed(1)}`;
    up = !up;
  }
  return d;
}

let measureCtx: CanvasRenderingContext2D | null = null;
function wrap(text: string, font: number, width: number): string[] {
  if (!measureCtx && typeof document !== 'undefined') measureCtx = document.createElement('canvas').getContext('2d');
  const ctx = measureCtx;
  const fits = (s: string) => (ctx ? ctx.measureText(s).width : s.length * font * 0.55) <= width;
  if (ctx) ctx.font = `${font}px ${HAND}`;
  const lines: string[] = [];
  let line = '';
  const words: string[] = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    let rest = word;
    while (rest.length > 1 && !fits(rest)) {
      let k = rest.length - 1;
      while (k > 1 && !fits(rest.slice(0, k))) k--;
      words.push(rest.slice(0, k));
      rest = rest.slice(k);
    }
    words.push(rest);
  }
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (!line || fits(next)) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/* Everything in the page's own pixels, so the same layout serves the overlay and the downloaded JPEG */
export function layoutInk(inks: Ink[], w: number, h: number, font: number): InkLayout {
  const stroke = Math.max(2, Math.round(Math.max(w, h) / 450));
  const shapes: Shape[] = [];
  const glyphs: Glyph[] = [];
  const notes: Note[] = [];
  const bottom = { left: 0, right: 0 };
  inks.forEach((ink, i) => {
    const r = inkRect(ink.box, w, h);
    const s = clamp(r.height * 1.1, w * 0.025, w * 0.07);
    const key = `${i}`;
    const right = Math.min(r.x + r.width + s * 0.2, w - s);
    const midY = r.y + r.height / 2;
    if (ink.mark === 'tick') {
      const y = clamp(midY - s / 2, 0, h - s);
      shapes.push({ key, d: `M${right} ${y + s * 0.55} L${right + s * 0.35} ${y + s} L${right + s} ${y}` });
    } else if (ink.mark === 'cross') {
      const p = s * 0.15;
      shapes.push({ key, d: `M${r.x - p} ${r.y - p} L${r.x + r.width + p} ${r.y + r.height + p} M${r.x + r.width + p} ${r.y - p} L${r.x - p} ${r.y + r.height + p}` });
    } else if (ink.mark === 'underline') {
      shapes.push({ key, d: wave(r.x, r.x + r.width, Math.min(h - stroke, r.y + r.height + stroke * 1.5), Math.max(stroke, s * 0.12), Math.max(stroke * 4, s * 0.45)) });
    } else if (ink.mark === 'circle') {
      const rx = r.width / 2 + s * 0.2, ry = r.height / 2 + s * 0.2, cx = r.x + r.width / 2;
      shapes.push({ key, d: `M${cx - rx} ${midY} A${rx} ${ry} 0 1 0 ${cx + rx} ${midY} A${rx} ${ry} 0 1 0 ${cx - rx} ${midY}` });
    } else if (ink.mark === 'question') {
      glyphs.push({ key, x: right, y: clamp(midY + s * 0.4, s, h), size: s * 1.2, text: '?' });
    } else {
      const side = marginSide(ink.box) === 'left' ? r.x : r.x + r.width;
      shapes.push({ key, d: `M${side} ${r.y} L${side} ${r.y + r.height}` });
    }
    const text = (ink.text || '').trim();
    if (!text) return;
    const sideName = marginSide(ink.box);
    const width = w * NOTE_WIDTH;
    const lines = wrap(text, font, width);
    const y = Math.max(r.y, bottom[sideName]);
    bottom[sideName] = y + lines.length * font * 1.3 + font * 0.3;
    notes.push({ key, x: sideName === 'left' ? w * 0.01 : w * (0.99 - NOTE_WIDTH), y, width, font, lines, text });
  });
  return { shapes, glyphs, notes, stroke };
}

function useWidth(): [RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    if (typeof ResizeObserver !== 'function') return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

async function download(src: string, w: number, h: number, layout: InkLayout, score: string | undefined, name: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineWidth = layout.stroke;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  layout.shapes.forEach(s => ctx.stroke(new Path2D(s.d)));
  layout.glyphs.forEach(g => {
    ctx.font = `bold ${g.size}px ${HAND}`;
    ctx.fillText(g.text, g.x, g.y);
  });
  if (score) drawScore(ctx, w, score);
  layout.notes.forEach(n => {
    ctx.font = `${n.font}px ${HAND}`;
    n.lines.forEach((line, k) => ctx.fillText(line, n.x, n.y + n.font * (k + 1) * 1.3 - n.font * 0.3));
  });
  const blob = await toJpeg(c, 0.9);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const scoreBox = (w: number) => {
  const size = w * 0.045;
  return { size, x: w * 0.97 - size * 3.2, y: w * 0.03 + size };
};

function drawScore(ctx: CanvasRenderingContext2D, w: number, score: string) {
  const b = scoreBox(w);
  ctx.font = `bold ${b.size}px ${HAND}`;
  ctx.fillText(score, b.x, b.y);
  ctx.beginPath();
  ctx.ellipse(b.x + b.size * 1.5, b.y - b.size * 0.35, b.size * 2, b.size * 0.95, -0.08, 0, Math.PI * 2);
  ctx.stroke();
}

export function RedInkPage({ src, w, h, inks, show, score, page, testID }: {
  src: string; w: number; h: number; inks: Ink[]; show: boolean; score?: string; page: number; testID?: string;
}) {
  const [ref, shown] = useWidth();
  const scale = shown ? shown / w : 0;
  const font = Math.round(Math.max(12 / (scale || 1), w * 0.024));
  const layout = useMemo(() => layoutInk(inks, w, h, font), [inks, w, h, font]);
  const [busy, setBusy] = useState(false);
  const b = scoreBox(w);
  const save = async () => {
    setBusy(true);
    try {
      await download(src, w, h, layout, score, `khata-${page + 1}.jpg`);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mt-2" data-testid={testID}>
      <div ref={ref} style={{ position: 'relative', width: '100%', maxWidth: 720, overflow: 'hidden', borderRadius: 8, border: '1px solid rgb(var(--line))' }}>
        <img src={src} alt={`Answer sheet page ${page + 1}`} data-testid="ink-img" draggable={false}
          style={{ display: 'block', width: '100%', height: 'auto' }} />
        {show && (
          <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" data-testid="ink-svg"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <g fill="none" stroke={INK} strokeWidth={layout.stroke} strokeLinecap="round" strokeLinejoin="round">
              {layout.shapes.map(s => <path key={s.key} d={s.d} data-testid="ink-mark" />)}
            </g>
            {layout.glyphs.map(g => (
              <text key={g.key} x={g.x} y={g.y} fill={INK} fontSize={g.size} fontWeight="bold" fontFamily={HAND} data-testid="ink-mark">?</text>
            ))}
            {score && (
              <g data-testid="ink-score">
                <text x={b.x} y={b.y} fill={INK} fontSize={b.size} fontWeight="bold" fontFamily={HAND}>{score}</text>
                <ellipse cx={b.x + b.size * 1.5} cy={b.y - b.size * 0.35} rx={b.size * 2} ry={b.size * 0.95} fill="none" stroke={INK}
                  strokeWidth={layout.stroke} transform={`rotate(-4 ${b.x + b.size * 1.5} ${b.y - b.size * 0.35})`} />
              </g>
            )}
          </svg>
        )}
        {show && scale > 0 && layout.notes.map(n => (
          <Txt key={n.key} testID="ink-note" size="" tone="" className="[overflow-wrap:anywhere]"
            style={{
              position: 'absolute', top: `${(n.y / h) * 100}%`, left: `${(n.x / w) * 100}%`, width: `${(n.width / w) * 100}%`,
              color: INK, fontSize: n.font * scale, lineHeight: n.font * scale * 1.3, fontFamily: HAND,
              transform: [{ rotate: '-2deg' }], textShadowColor: '#fff', textShadowRadius: 2, textShadowOffset: { width: 0, height: 0 },
            } as object}>
            {n.text}
          </Txt>
        ))}
      </div>
      <Row className="mt-1.5">
        <Button size="sm" onPress={save} disabled={busy} testID={`ink-dl-${page}`}>{busy ? 'Preparing…' : 'Download image'}</Button>
      </Row>
    </div>
  );
}

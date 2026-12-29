import { Platform } from 'react-native';

/* Web-only press feedback: a ripple grows from the point that was clicked or tapped, inside the pressed
   control's own shape. It is drawn in a separate layer on <body> (pointer-events: none), so React's nodes are
   never touched and the ripple stays visible for a moment even when the press navigates to another page. */

const TARGET = 'a[href],[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="menuitem"],[role="tab"],[role="switch"],[tabindex="0"]';
const SKIP = 'input,textarea,select,[contenteditable="true"]';
const TOUCH_DELAY = 70;
const TOUCH_SLOP = 10;
const MIN_HOLD = 220;
const BIG_SHARE = 0.6;

type Live = { host: HTMLDivElement; born: number; done: boolean };

export function pressTarget(start: Element | null): HTMLElement | null {
  if (!start || start.closest(SKIP)) return null;
  const el = start.closest<HTMLElement>(TARGET);
  if (!el || el.getAttribute('aria-disabled') === 'true' || (el as HTMLButtonElement).disabled) return null;
  return el;
}

function parseRgb(c: string): [number, number, number, number] | null {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (p.length < 3 || p.some(n => Number.isNaN(n))) return null;
  return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
}

function backdrop(el: HTMLElement): [number, number, number] {
  for (let n: HTMLElement | null = el; n; n = n.parentElement) {
    const c = parseRgb(getComputedStyle(n).backgroundColor);
    if (c && c[3] > 0.5) return [c[0], c[1], c[2]];
  }
  return [255, 255, 255];
}

export function rippleColor(bg: [number, number, number], blue: string): string {
  const lum = (0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2]) / 255;
  if (lum < 0.4) return 'rgba(255,255,255,0.28)';
  return blue ? `rgb(${blue} / 0.2)` : 'rgba(35,54,184,0.2)';
}

function spawn(el: HTMLElement, x: number, y: number): Live | null {
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return null;
  if (r.width * r.height > BIG_SHARE * window.innerWidth * window.innerHeight) return null;
  const cs = getComputedStyle(el);
  const host = document.createElement('div');
  host.className = 'lm-press';
  host.setAttribute('aria-hidden', 'true');
  host.style.left = `${r.left}px`;
  host.style.top = `${r.top}px`;
  host.style.width = `${r.width}px`;
  host.style.height = `${r.height}px`;
  host.style.borderRadius = cs.borderRadius;
  const px = Math.min(Math.max(x - r.left, 0), r.width);
  const py = Math.min(Math.max(y - r.top, 0), r.height);
  const size = 2 * Math.hypot(Math.max(px, r.width - px), Math.max(py, r.height - py));
  const dot = document.createElement('span');
  dot.className = 'lm-press-dot';
  dot.style.width = dot.style.height = `${size}px`;
  dot.style.left = `${px - size / 2}px`;
  dot.style.top = `${py - size / 2}px`;
  dot.style.background = rippleColor(backdrop(el), cs.getPropertyValue('--blue').trim());
  host.appendChild(dot);
  document.body.appendChild(host);
  return { host, born: performance.now(), done: false };
}

function release(live: Live | null) {
  if (!live || live.done) return;
  live.done = true;
  const wait = Math.max(0, MIN_HOLD - (performance.now() - live.born));
  setTimeout(() => {
    live.host.classList.add('lm-press-out');
    setTimeout(() => live.host.remove(), 450);
  }, wait);
}

export function installPressFeedback(): () => void {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return () => {};
  let live: Live | null = null;
  let pending: { timer: ReturnType<typeof setTimeout>; el: HTMLElement; x: number; y: number } | null = null;

  const startNow = (el: HTMLElement, x: number, y: number) => {
    release(live);
    live = spawn(el, x, y);
  };
  const cancelPending = () => {
    if (pending) clearTimeout(pending.timer);
    pending = null;
  };

  const down = (e: PointerEvent) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const el = pressTarget(e.target as Element);
    if (!el) return;
    cancelPending();
    if (e.pointerType === 'touch') {
      const p = { el, x: e.clientX, y: e.clientY, timer: setTimeout(() => { pending = null; startNow(p.el, p.x, p.y); }, TOUCH_DELAY) };
      pending = p;
    } else startNow(el, e.clientX, e.clientY);
  };
  const move = (e: PointerEvent) => {
    if (pending && Math.hypot(e.clientX - pending.x, e.clientY - pending.y) > TOUCH_SLOP) cancelPending();
  };
  const up = () => {
    if (pending) {
      const p = pending;
      cancelPending();
      startNow(p.el, p.x, p.y);
    }
    release(live);
    live = null;
  };
  const cancel = () => {
    cancelPending();
    release(live);
    live = null;
  };
  const key = (e: KeyboardEvent) => {
    if ((e.key !== 'Enter' && e.key !== ' ') || e.repeat) return;
    const el = pressTarget(e.target as Element);
    if (!el || el !== e.target) return;
    const r = el.getBoundingClientRect();
    startNow(el, r.left + r.width / 2, r.top + r.height / 2);
    release(live);
    live = null;
  };

  document.addEventListener('pointerdown', down, true);
  document.addEventListener('pointermove', move, true);
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', cancel, true);
  document.addEventListener('keydown', key, true);
  return () => {
    cancel();
    document.removeEventListener('pointerdown', down, true);
    document.removeEventListener('pointermove', move, true);
    document.removeEventListener('pointerup', up, true);
    document.removeEventListener('pointercancel', cancel, true);
    document.removeEventListener('keydown', key, true);
  };
}

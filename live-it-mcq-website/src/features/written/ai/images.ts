import { fitSize, IMAGE_LONG_EDGE } from '@/lib/aiGrade';

/* Photos of the answer sheet, re-encoded in the browser: EXIF (and its GPS) is dropped, the long edge is at most
   2000 px and a page is at most about 600 KB. Nothing is stored. Pages are shown through data: URLs because the
   site's CSP allows data: images but not blob: ones. */

export const MAX_BYTES = 600 * 1024;
export const SMALL_EDGE = 800;
const DARK_LUMA = 60;

export type ShotWarn = 'small' | 'dark';

export interface Shot {
  key: string;
  blob: Blob;
  /** data:image/jpeg;base64,... for <img> */
  url: string;
  /** the base64 part of url, as sent to the model */
  data: string;
  w: number;
  h: number;
  warn: ShotWarn[];
}

export class ImageError extends Error {
  constructor(message = 'Could not open this image. Please use JPG or PNG.') {
    super(message);
    this.name = 'ImageError';
  }
}

type Source = ImageBitmap | HTMLImageElement;

let seq = 0;
const newKey = () => `p${Date.now().toString(36)}${(seq++).toString(36)}`;

/* the <img> fallback reads the file through a data: URL: a blob: URL is blocked by the site's CSP (img-src has no blob:) */
async function loadImg(blob: Blob): Promise<HTMLImageElement> {
  const url = await toDataUrl(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new ImageError());
    img.src = url;
  });
}

/* createImageBitmap with imageOrientation applies the EXIF rotation; an <img> does too in current browsers */
async function decode(blob: Blob): Promise<Source> {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(blob, { imageOrientation: 'from-image' });
    } catch { /* older Safari rejects the option or the format: try an <img> */ }
  }
  return loadImg(blob);
}

const sizeOf = (s: Source) => ('naturalWidth' in s ? { w: s.naturalWidth, h: s.naturalHeight } : { w: s.width, h: s.height });
const release = (s: Source) => { if ('close' in s) s.close(); };

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) throw new ImageError();
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  return [c, ctx];
}

export function toJpeg(c: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => c.toBlob(b => (b ? resolve(b) : reject(new ImageError())), 'image/jpeg', quality));
}

/* mean luminance (0-255) of a 64 px thumbnail */
function luma(src: CanvasImageSource): number {
  const [, ctx] = canvas(64, 64);
  ctx.drawImage(src, 0, 0, 64, 64);
  const d = ctx.getImageData(0, 0, 64, 64).data;
  let sum = 0;
  for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
  return sum / (d.length / 4);
}

async function encode(src: Source, w: number, h: number): Promise<{ blob: Blob; w: number; h: number }> {
  const steps: [number, number][] = [[IMAGE_LONG_EDGE, 0.82], [IMAGE_LONG_EDGE, 0.7], [1600, 0.7]];
  let out: { blob: Blob; w: number; h: number } | null = null;
  for (const [edge, q] of steps) {
    const size = fitSize(w, h, edge);
    const [c, ctx] = canvas(size.w, size.h);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, size.w, size.h);
    out = { blob: await toJpeg(c, q), w: size.w, h: size.h };
    if (out.blob.size <= MAX_BYTES) break;
  }
  return out!;
}

export async function prepare(file: Blob): Promise<Shot> {
  let src: Source;
  try {
    src = await decode(file);
  } catch {
    throw new ImageError();
  }
  try {
    const { w, h } = sizeOf(src);
    if (!w || !h) throw new ImageError();
    const out = await encode(src, w, h);
    const warn: ShotWarn[] = [];
    if (Math.max(w, h) < SMALL_EDGE) warn.push('small');
    if (luma(src) < DARK_LUMA) warn.push('dark');
    const url = await toDataUrl(out.blob);
    return { key: newKey(), blob: out.blob, url, data: base64Of(url), w: out.w, h: out.h, warn };
  } finally {
    release(src);
  }
}

/* a quarter turn counter-clockwise (↺); the page is already within the size limits */
export async function rotate(shot: Shot): Promise<Shot> {
  const src = await decode(shot.blob);
  try {
    const { w, h } = sizeOf(src);
    const [c, ctx] = canvas(h, w);
    ctx.translate(0, w);
    ctx.rotate(-Math.PI / 2);
    ctx.drawImage(src, 0, 0, w, h);
    const blob = await toJpeg(c, 0.82);
    const url = await toDataUrl(blob);
    return { ...shot, key: newKey(), blob, url, data: base64Of(url), w: h, h: w };
  } finally {
    release(src);
  }
}

export function toDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new ImageError());
    r.readAsDataURL(blob);
  });
}

const base64Of = (url: string) => url.slice(url.indexOf(',') + 1);

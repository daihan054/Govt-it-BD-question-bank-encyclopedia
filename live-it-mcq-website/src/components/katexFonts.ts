import { Asset } from 'expo-asset';

const FONTS: [string, number][] = [
  ['KaTeX_AMS-Regular', require('katex/dist/fonts/KaTeX_AMS-Regular.woff2')],
  ['KaTeX_Caligraphic-Bold', require('katex/dist/fonts/KaTeX_Caligraphic-Bold.woff2')],
  ['KaTeX_Caligraphic-Regular', require('katex/dist/fonts/KaTeX_Caligraphic-Regular.woff2')],
  ['KaTeX_Fraktur-Bold', require('katex/dist/fonts/KaTeX_Fraktur-Bold.woff2')],
  ['KaTeX_Fraktur-Regular', require('katex/dist/fonts/KaTeX_Fraktur-Regular.woff2')],
  ['KaTeX_Main-Bold', require('katex/dist/fonts/KaTeX_Main-Bold.woff2')],
  ['KaTeX_Main-BoldItalic', require('katex/dist/fonts/KaTeX_Main-BoldItalic.woff2')],
  ['KaTeX_Main-Italic', require('katex/dist/fonts/KaTeX_Main-Italic.woff2')],
  ['KaTeX_Main-Regular', require('katex/dist/fonts/KaTeX_Main-Regular.woff2')],
  ['KaTeX_Math-BoldItalic', require('katex/dist/fonts/KaTeX_Math-BoldItalic.woff2')],
  ['KaTeX_Math-Italic', require('katex/dist/fonts/KaTeX_Math-Italic.woff2')],
  ['KaTeX_SansSerif-Bold', require('katex/dist/fonts/KaTeX_SansSerif-Bold.woff2')],
  ['KaTeX_SansSerif-Italic', require('katex/dist/fonts/KaTeX_SansSerif-Italic.woff2')],
  ['KaTeX_SansSerif-Regular', require('katex/dist/fonts/KaTeX_SansSerif-Regular.woff2')],
  ['KaTeX_Script-Regular', require('katex/dist/fonts/KaTeX_Script-Regular.woff2')],
  ['KaTeX_Size1-Regular', require('katex/dist/fonts/KaTeX_Size1-Regular.woff2')],
  ['KaTeX_Size2-Regular', require('katex/dist/fonts/KaTeX_Size2-Regular.woff2')],
  ['KaTeX_Size3-Regular', require('katex/dist/fonts/KaTeX_Size3-Regular.woff2')],
  ['KaTeX_Size4-Regular', require('katex/dist/fonts/KaTeX_Size4-Regular.woff2')],
  ['KaTeX_Typewriter-Regular', require('katex/dist/fonts/KaTeX_Typewriter-Regular.woff2')],
];

let injected = false;

export function injectKatexFonts() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = FONTS.map(([name, mod]) => {
    const [family, variant] = name.split('-');
    const weight = /Bold/.test(variant) ? 700 : 400;
    const style = /Italic/.test(variant) ? 'italic' : 'normal';
    return `@font-face{font-family:${family};font-style:${style};font-weight:${weight};font-display:block;src:url(${JSON.stringify(Asset.fromModule(mod).uri)}) format("woff2")}`;
  }).join('');
  const el = document.createElement('style');
  el.id = 'katex-fonts';
  el.textContent = css;
  document.head.appendChild(el);
}

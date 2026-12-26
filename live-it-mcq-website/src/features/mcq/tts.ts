import { Platform } from 'react-native';
import { LETTERS } from '@/lib/bn';

const tts = (): SpeechSynthesis | null =>
  Platform.OS === 'web' && typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;

export const hasTts = (): boolean => !!tts();

function bnVoice(): SpeechSynthesisVoice | null {
  const t = tts();
  if (!t) return null;
  const v = t.getVoices();
  return v.find(x => /^bn/i.test(x.lang)) || v.find(x => /bangla|bengali/i.test(x.name)) || null;
}

function utterance(text: string): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text);
  const v = bnVoice();
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  } else u.lang = 'bn-BD';
  u.rate = 0.95;
  return u;
}

export function stopSpeak(): void {
  const t = tts();
  if (t) t.cancel();
  playingAll = false;
}

export function speakOne(text: string): void {
  const t = tts();
  if (!t || !text) return;
  t.cancel();
  t.speak(utterance(text));
}

let playingAll = false;
export const isPlayingAll = (): boolean => playingAll;

/* app.js playAll(): reads the cards one after another; a second press stops. Returns whether it is now playing. */
export function playAll(texts: string[], onDone?: () => void): boolean {
  const t = tts();
  if (!t) {
    window.alert('এই ব্রাউজারে কথা বলার সুবিধা নেই।');
    return false;
  }
  t.cancel();
  if (playingAll) {
    playingAll = false;
    return false;
  }
  playingAll = true;
  const next = (i: number) => {
    if (!playingAll || i >= texts.length) {
      playingAll = false;
      onDone?.();
      return;
    }
    const u = utterance(texts[i]);
    u.onend = () => next(i + 1);
    t.speak(u);
  };
  next(0);
  return true;
}

/* plain text of a question as the old cardText() read it from the page */
export function plain(md: string): string {
  return String(md)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/```[a-z]*\n?|```/g, '')
    .replace(/[*_`#>$]|\\\(|\\\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const cardText = (q: { q: string; options: string[] }): string =>
  [plain(q.q), ...q.options.map((o, i) => `${LETTERS[i] ?? ''} ${plain(o)}`.trim())].filter(Boolean).join('। ');

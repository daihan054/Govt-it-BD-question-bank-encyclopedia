/* The YouTube IFrame API, loaded only when a course page needs it (app.js loadYtApi / ytRecord). */

export interface YtPlayer {
  getCurrentTime(): number;
  getDuration(): number;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
}

export interface YtNamespace {
  Player: new (el: HTMLElement, opts: {
    videoId: string;
    playerVars: Record<string, number>;
    events: { onReady(e: { target: YtPlayer }): void; onStateChange(e: { data: number; target: YtPlayer }): void };
  }) => YtPlayer;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
}

declare global {
  interface Window {
    YT?: YtNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<YtNamespace> | null = null;

export const loadYtApi = (): Promise<YtNamespace> => api || (api = new Promise(ok => {
  if (window.YT && window.YT.Player) return ok(window.YT);
  window.onYouTubeIframeAPIReady = () => ok(window.YT as YtNamespace);
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
}));

/* saves the playing YouTube class's position right away */
let record: ((now?: boolean) => void) | null = null;
let listening = false;

export function setYtRecord(fn: ((now?: boolean) => void) | null): void {
  record = fn;
  if (listening || typeof window === 'undefined') return;
  listening = true;
  window.addEventListener('pagehide', () => record && record(true));
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && record && record(true));
}

export const isYtRecord = (fn: unknown): boolean => record === fn;

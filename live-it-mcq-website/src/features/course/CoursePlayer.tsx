import { useEffect, useRef } from 'react';
import { Platform, View } from 'react-native';
import { Txt } from '@/components/Txt';
import { cstat, VIDEO_SAVE_STEP_SEC, videoResumeAt, watchChange, youtubeStart, YT_SAVE_EVERY_MS, ENDED_CHANGE } from '@/lib/course';
import { progressStore } from '@/state/store';
import type { CourseVideos } from './access';
import type { Lesson } from './lessons';
import { isYtRecord, loadYtApi, setYtRecord, type YtPlayer } from './youtube';

const FILL = { position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 } as const;

const store = () => progressStore.getState();

/* the ids come only from useCourseAccess().videos (approved users); anything that is not a plain id or an https/same-site folder is ignored */
export type VideoSource = CourseVideos;

const ID = /^[A-Za-z0-9_-]{6,80}$/;
const cleanId = (id: unknown): string | undefined => (typeof id === 'string' && ID.test(id) ? id : undefined);
const videoBase = (src: VideoSource): string => (/^(https:\/\/[^\s"'<>]+\/|\/(?!\/)[^\s"'<>]*\/)$/.test(src.VIDEO_BASE || '') ? src.VIDEO_BASE : '');

export const videoFile = (l: Lesson, src: VideoSource) => `${videoBase(src)}class-${String(l.v).padStart(2, '0')}.mp4`;
export const youtubeId = (l: Lesson, src: VideoSource): string | undefined => (!videoBase(src) && l.v ? cleanId(src.YT_IDS?.[l.v]) : undefined);
export const driveId = (l: Lesson, src: VideoSource): string | undefined => (!videoBase(src) && l.v ? cleanId(src.DRIVE?.[l.v]) : undefined);
export const hasVideo = (l: Lesson, src: VideoSource): boolean => !!(videoBase(src) || youtubeId(l, src) || driveId(l, src));

function YouTubeBox({ v, videoId, onEnded }: { v: number; videoId: string; onEnded: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const ended = useRef(onEnded);
  ended.current = onEnded;

  useEffect(() => {
    const box = host.current;
    if (!box) return;
    const el = document.createElement('div');
    el.id = `ytp-${v}`;
    box.appendChild(el);
    let alive = true, played = false, timer: ReturnType<typeof setInterval> | undefined, yp: YtPlayer | null = null, player: YtPlayer | null = null;
    const record = (now?: boolean) => {
      if (!played) return;
      if (!yp || !yp.getIframe().isConnected) {
        if (isYtRecord(record)) setYtRecord(null);
        clearInterval(timer);
        return;
      }
      const t = yp.getCurrentTime() || 0, d = yp.getDuration() || 0;
      if (!d) return;
      store().markClass(v, watchChange(cstat(store().course, v), t, d));
      store().saveCourse(now);
    };
    loadYtApi().then(YT => {
      if (!alive) return;
      setYtRecord(record);
      player = new YT.Player(el, {
        videoId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, start: youtubeStart(cstat(store().course, v)) },
        events: {
          onReady: e => {
            yp = e.target;
            Object.assign(yp.getIframe().style, { position: 'absolute', inset: '0', width: '100%', height: '100%', border: '0' });
          },
          onStateChange: e => {
            if (!yp) return;
            if (e.data === YT.PlayerState.PLAYING) {
              played = true;
              if (!timer) timer = setInterval(record, YT_SAVE_EVERY_MS);
            }
            if (e.data === YT.PlayerState.PAUSED) record(true);
            if (e.data === YT.PlayerState.ENDED) {
              clearInterval(timer);
              if (isYtRecord(record)) setYtRecord(null);
              yp = null;
              store().markClass(v, ENDED_CHANGE);
              store().saveCourse(true);
              ended.current();
            }
          },
        },
      });
      const iframe = box.querySelector('iframe');
      if (iframe) Object.assign(iframe.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', border: '0' });
    });
    return () => {
      alive = false;
      if (yp) record(true);
      clearInterval(timer);
      if (isYtRecord(record)) setYtRecord(null);
      try { player?.destroy(); } catch { /* already gone */ }
      box.innerHTML = '';
    };
  }, [v, videoId]);

  return <div ref={host} style={FILL} />;
}

function FileVideo({ lesson, src, onEnded }: { lesson: Lesson; src: VideoSource; onEnded: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const saved = useRef(0);
  const v = lesson.v as number;
  return (
    <video ref={ref} controls preload="metadata" playsInline src={videoFile(lesson, src)} style={FILL}
      onLoadedMetadata={() => {
        const vid = ref.current;
        if (!vid) return;
        const at = videoResumeAt(cstat(store().course, v), vid.duration);
        if (at !== null) vid.currentTime = at;
      }}
      onTimeUpdate={() => {
        const vid = ref.current;
        if (!vid || Math.abs(vid.currentTime - saved.current) < VIDEO_SAVE_STEP_SEC) return;
        saved.current = vid.currentTime;
        store().markClass(v, watchChange(cstat(store().course, v), saved.current, vid.duration || 0));
        store().saveCourse();
      }}
      onEnded={() => { store().markClass(v, ENDED_CHANGE); store().saveCourse(true); onEnded(); }} />
  );
}

/* app.css .player: 16:9, black, rounded; YouTube (with saved progress), a hosted file, or Google Drive; nothing without an id */
export function CoursePlayer({ lesson, src, onEnded }: { lesson: Lesson; src: VideoSource; onEnded: () => void }) {
  const yt = youtubeId(lesson, src), drive = driveId(lesson, src);
  if (!hasVideo(lesson, src)) {
    return (
      <View testID="noplayer" className="w-full items-center justify-center rounded-xl border border-line bg-soft p-6" style={{ aspectRatio: 16 / 9 }}>
        <Txt tone="text-mut">এই class-এর ভিডিও এখনো যোগ করা হয়নি।</Txt>
      </View>
    );
  }
  let inner = null;
  if (Platform.OS === 'web') {
    inner = videoBase(src) ? <FileVideo lesson={lesson} src={src} onEnded={onEnded} />
      : yt ? <YouTubeBox v={lesson.v as number} videoId={yt} onEnded={onEnded} />
      : <iframe src={`https://drive.google.com/file/d/${drive}/preview`} allow="autoplay; fullscreen" allowFullScreen
          title={lesson.video} style={FILL} />;
  }
  return (
    <View testID="player" className="relative w-full overflow-hidden rounded-xl bg-black" style={{ aspectRatio: 16 / 9 }}>
      {inner}
    </View>
  );
}

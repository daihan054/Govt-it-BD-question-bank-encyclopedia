import { useRef } from 'react';
import { Platform, View } from 'react-native';
import { Txt } from '@/components/Txt';
import { cstat, VIDEO_SAVE_STEP_SEC, videoResumeAt, watchChange, ENDED_CHANGE } from '@/lib/course';
import { progressStore } from '@/state/store';
import type { CourseVideos } from './access';
import type { Lesson } from './lessons';

const FILL = { position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 } as const;

const store = () => progressStore.getState();

/* the ids come only from useCourseAccess().videos (approved users); anything that is not a plain id or an https/same-site folder is ignored */
export type VideoSource = CourseVideos;

const ID = /^[A-Za-z0-9_-]{6,80}$/;
const cleanId = (id: unknown): string | undefined => (typeof id === 'string' && ID.test(id) ? id : undefined);
const videoBase = (src: VideoSource): string => (/^(https:\/\/[^\s"'<>]+\/|\/(?!\/)[^\s"'<>]*\/)$/.test(src.VIDEO_BASE || '') ? src.VIDEO_BASE : '');

export const videoFile = (l: Lesson, src: VideoSource) => `${videoBase(src)}class-${String(l.v).padStart(2, '0')}.mp4`;
export const driveId = (l: Lesson, src: VideoSource): string | undefined => (!videoBase(src) && l.v ? cleanId(src.DRIVE?.[l.v]) : undefined);
export const hasVideo = (l: Lesson, src: VideoSource): boolean => !!(videoBase(src) || driveId(l, src));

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

/* app.css .player: 16:9, black, rounded; Google Drive, or a hosted file (with saved progress) when VIDEO_BASE is set; nothing without an id */
export function CoursePlayer({ lesson, src, onEnded }: { lesson: Lesson; src: VideoSource; onEnded: () => void }) {
  const drive = driveId(lesson, src);
  if (!hasVideo(lesson, src)) {
    return (
      <View testID="noplayer" className="w-full items-center justify-center rounded-xl border border-line bg-soft p-6" style={{ aspectRatio: 16 / 9 }}>
        <Txt tone="text-mut">The video for this class has not been added yet.</Txt>
      </View>
    );
  }
  let inner = null;
  if (Platform.OS === 'web') {
    inner = videoBase(src) ? <FileVideo lesson={lesson} src={src} onEnded={onEnded} />
      : <iframe src={`https://drive.google.com/file/d/${drive}/preview`} allow="autoplay; fullscreen" allowFullScreen
          title={lesson.video} style={FILL} />;
  }
  return (
    <View testID="player" className="relative w-full overflow-hidden rounded-xl bg-black" style={{ aspectRatio: 16 / 9 }}>
      {inner}
    </View>
  );
}

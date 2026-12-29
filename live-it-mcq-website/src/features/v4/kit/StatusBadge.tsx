import { Platform, View } from 'react-native';
import { cn } from '@/components/cn';
import { COPY } from './copy';
import { Icon } from './Icon';
import { T } from './T';

/* one state language for every tree level and section (plan 2.1 #3): not started (empty ring), partial (ring with %),
   done (green ✓). progress is a share 0..1, as the v3 tick hooks give it; null means not started, 0 means started (0%), as in v3. */
export interface StatusValue {
  done?: boolean;
  progress?: number | null;
}

export const statusPct = (p: number | null | undefined): number => Math.max(0, Math.min(99, Math.round((p ?? 0) * 100)));

export const statusLabel = (s: StatusValue): string =>
  s.done ? COPY.status.done : s.progress != null ? COPY.status.partial(statusPct(s.progress)) : COPY.status.none;

export function StatusBadge({ done, progress, size = 'md', showPct = true, testID = 'v4-status' }: StatusValue & {
  size?: 'sm' | 'md'; showPct?: boolean; testID?: string;
}) {
  const d = size === 'sm' ? 20 : 28;
  const label = statusLabel({ done, progress });
  const state = done ? 'done' : progress != null ? 'partial' : 'none';
  if (state === 'done') {
    return (
      <View role="img" aria-label={label} testID={testID} {...{ dataSet: { state } } as object}
        className="flex-none items-center justify-center rounded-full bg-ok" style={{ width: d, height: d }}>
        <Icon name="check" size={d - 10} tone="onfill" strokeWidth={3} />
      </View>
    );
  }
  const pct = state === 'partial' ? statusPct(progress) : 0;
  const r = d / 2 - 2.5;
  const c = 2 * Math.PI * r;
  return (
    <View role="img" aria-label={label} testID={testID} {...{ dataSet: { state } } as object}
      className="flex-none flex-row items-center gap-1.5">
      {Platform.OS === 'web' ? (
        <svg width={d} height={d} viewBox={`0 0 ${d} ${d}`} aria-hidden="true" style={{ display: 'block', transform: 'rotate(-90deg)' }}>
          <circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke="rgb(var(--line))" strokeWidth={3} />
          {pct > 0 && <circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke="rgb(var(--warn))" strokeWidth={3} strokeLinecap="round"
            strokeDasharray={`${(c * pct) / 100} ${c}`} />}
        </svg>
      ) : <View className={cn('rounded-full border-[3px]', pct ? 'border-warn' : 'border-line')} style={{ width: d, height: d }} />}
      {showPct && state === 'partial' ? <T v="caption" b tone="warn">{`${pct}%`}</T> : null}
    </View>
  );
}

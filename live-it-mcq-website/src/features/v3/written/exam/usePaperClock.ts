import { useEffect, useState } from 'react';
import type { RunningWritten } from '@/state/types';

export function usePaperClock(S: RunningWritten, onTimeUp: () => void): number {
  const left = () => S.minutes * 60 - (Date.now() - S.startedAt) / 1000;
  const [secs, setSecs] = useState(left);
  useEffect(() => {
    const tick = () => {
      const l = left();
      setSecs(l);
      if (l <= 0) {
        clearInterval(id);
        onTimeUp();
      }
    };
    const id = setInterval(tick, 500);
    tick();
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [S]);
  return secs;
}

import { useCallback, useEffect, useState } from 'react';

const FIRST = 30, STEP = 80;

/* Renders a long list in steps: the first cards at once, the rest a chunk per frame, so the page shows quickly. */
export function useProgressive(total: number, resetKey?: unknown) {
  const [limit, setLimit] = useState(FIRST);
  useEffect(() => { setLimit(FIRST); }, [resetKey]);
  useEffect(() => {
    if (limit >= total) return;
    const id = setTimeout(() => setLimit(l => Math.min(total, l + STEP)), 16);
    return () => clearTimeout(id);
  }, [limit, total]);
  const ensure = useCallback((n: number) => setLimit(l => Math.max(l, n)), []);
  return { limit, ensure };
}

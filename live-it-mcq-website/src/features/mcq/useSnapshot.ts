import { useState } from 'react';

/* Takes the value once it is ready and keeps it, like the old pages that built their list once per visit. */
export function useSnapshot<T>(value: T | null | undefined): T | undefined {
  const [kept, setKept] = useState<T | undefined>(value ?? undefined);
  if (kept === undefined && value !== null && value !== undefined) {
    setKept(value);
    return value;
  }
  return kept;
}

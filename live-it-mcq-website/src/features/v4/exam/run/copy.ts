export const RUN = {
  info: (n: number, min: number, perQ: number, ok: number, wrong: number) =>
    `${n} questions · ${min} min (${perQ}s × questions) · Correct +${ok} · Wrong ${wrong}`,
  hint: 'Tap the same option again to clear your answer',
} as const;

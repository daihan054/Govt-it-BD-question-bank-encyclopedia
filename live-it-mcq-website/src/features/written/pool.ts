import type { WrittenExamSpec } from '../../lib/written';
import type { QuestionSource } from '../../state/types';

type Sourced = { source?: string };

/* wShown's rule (features/v3/written/data.ts) without its imports, so node tests can load this file */
const inSource = (q: Sourced, src: QuestionSource): boolean => src === 'both' || (q.source === 'practice' ? 'practice' : 'previous') === src;

/* the last guard before a written exam starts: only questions of the written source setting go in */
export const examInSource = <W extends Sourced>(exam: WrittenExamSpec<W>, src: QuestionSource): WrittenExamSpec<W> =>
  src === 'both' ? exam : { ...exam, questions: exam.questions.filter(q => inSource(q, src)) };

/* the questions of a scoped exam: ids in their order, looked up in the scope's list, cut to the source setting */
export function scopedPick<W extends Sourced & { id: string }>(ids: string[], list: W[], src: QuestionSource): W[] {
  const byId = new Map(list.map(q => [q.id, q]));
  return ids.map(id => byId.get(id)).filter((q): q is W => !!q && inSource(q, src));
}

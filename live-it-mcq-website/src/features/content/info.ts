import { isShown, mcqIdMap } from '../../data/select';
import type { IdIndex, Job } from '../../data/types';
import { examDateKey } from '../../lib/exam';

type QuestionSource = 'both' | 'previous' | 'practice';

/* app.js examList() from jobs.json: exams with visible questions, newest first */
export function recentExams(jobs: Job[], ids: IdIndex, src: QuestionSource, count = 12): [string, number][] {
  const map = mcqIdMap(ids);
  return jobs
    .map(j => [j.name, j.ids.filter(id => { const x = map.get(id); return !!x && isShown(x.source, src); }).length] as [string, number])
    .filter(([, n]) => n > 0)
    .sort((a, b) => examDateKey(b[0]).localeCompare(examDateKey(a[0])) || a[0].localeCompare(b[0]))
    .slice(0, count);
}

/* app.js parseInfo(): each "## " part becomes a collapsible section */
export function parseInfo(text: string): ({ title: string; body: string } | { body: string })[] {
  if (!text || !text.trim()) return [];
  return text.split(/\n(?=##\s)/).flatMap(p => {
    const m = p.match(/^##\s+(.+)/);
    if (!m) return p.trim() ? [{ body: p }] : [];
    return [{ title: m[1].trim(), body: p.slice(m[0].length) }];
  });
}

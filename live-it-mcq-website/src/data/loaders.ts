import { dataUrl } from '@/lib/assets';
import type {
  DataIndex, Handnote, IdIndex, ImageSizes, Job, Pool, Question, SavedExam, SearchIndex, Suggestion, TextById, Viva,
  WrittenQuestion,
} from './types';

/* One request per file: the hooks in queries.ts and fetchTopics() share these promises. A failed request is
   forgotten, so the next call tries again. The data URLs carry no version and Pages sends max-age=600, so every
   request revalidates (a cheap 304 when unchanged): a page loaded after a deploy never mixes old and new files. */
const cache = new Map<string, Promise<unknown>>();

function load<T>(path: string, parse: (r: Response) => Promise<T>, missing?: T): Promise<T> {
  let p = cache.get(path) as Promise<T> | undefined;
  if (!p) {
    p = fetch(dataUrl(path), { cache: 'no-cache' }).then(r => {
      if (r.ok) return parse(r);
      if (r.status === 404 && missing !== undefined) return missing;
      throw new Error(`${path}: HTTP ${r.status}`);
    });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return p;
}

const json = <T>(path: string, missing?: T) => load<T>(path, r => r.json() as Promise<T>, missing);
const file = (dir: string, name: string) => `${dir}/${encodeURIComponent(name)}.json`;

export const loadIndex = () => json<DataIndex>('index.json');
export const loadIds = () => json<IdIndex>('ids.json');
export const loadTopicMcq = (topic: string) => json<Question[]>(file('mcq', topic));
export const loadExplanations = (topic: string) => json<TextById>(file('explanations', topic), {});
export const loadSearchIndex = () => json<SearchIndex>('search.json');
export const loadWrittenTopic = (topic: string) => json<WrittenQuestion[]>(file('written', topic));
export const loadAnswers = (topic: string) => json<TextById>(file('answers', topic), {});
export const loadHandnote = (id: string) => json<Handnote>(file('handnotes', id));
export const loadSuggestion = (id: string) => json<Suggestion>(file('suggestions', id));
export const loadViva = (id: string) => json<Viva>(file('viva', id));
export const loadExams = () => json<SavedExam[]>('exams.json');
export const loadJobs = () => json<Job[]>('jobs.json');
export const loadPool = () => json<Pool>('pool.json');
export const loadImageSizes = () => json<ImageSizes>('images.json', {});
export const loadInfoPanel = () => load<string>('info-panel.md', r => r.text(), '');

/* MCQs of several topics, in bank order (the order app.js's BANK had), so seeded shuffles pick the same questions. */
export async function fetchTopics(topics: string[]): Promise<Question[]> {
  const wanted = new Set(topics);
  const [index, lists] = await Promise.all([loadIndex(), Promise.all([...wanted].map(loadTopicMcq))]);
  const byTopic = new Map([...wanted].map((t, i) => [t, lists[i]] as const));
  const out: Question[] = [];
  for (const [topic, source] of index.mcq.order) {
    const list = byTopic.get(topic);
    if (list) for (const q of list) if (q.source === source) out.push(q);
  }
  return out;
}

/* Every MCQ topic, in bank order (what app.js called BANK). */
export const fetchAllMcq = async (): Promise<Question[]> =>
  fetchTopics((await loadIndex()).mcq.topics.map(t => t.topic));

/* Written questions of several topics, in written order (what app.js's WRITTEN had). */
export async function fetchWrittenTopics(topics: string[]): Promise<WrittenQuestion[]> {
  const wanted = [...new Set(topics)];
  const [ids, lists] = await Promise.all([loadIds(), Promise.all(wanted.map(loadWrittenTopic))]);
  const byId = new Map(lists.flat().map(q => [q.id, q] as const));
  const out: WrittenQuestion[] = [];
  for (const [id] of ids.written) {
    const q = byId.get(id);
    if (q) out.push(q);
  }
  return out;
}

export const fetchAllWritten = async (): Promise<WrittenQuestion[]> =>
  fetchWrittenTopics((await loadIndex()).written.topics.map(t => t.topic));

/* Size of an image from its src as the data or the page has it (/repo/..., repo/..., <site>/repo/..., encoded or not). */
export function imageSize(sizes: ImageSizes | undefined, src: string): [number, number] | undefined {
  if (!sizes) return undefined;
  const m = /(?:^|\/)repo\/([^?#]+)/.exec(src);
  if (!m) return undefined;
  const rel = m[1];
  try {
    return sizes[decodeURIComponent(rel)] ?? sizes[rel];
  } catch {
    return sizes[rel];
  }
}

import { subKey } from '../lib/exam';
import type { DataIndex, IdIndex, McqTopic, Pool, Source, SourceIndex, WrittenTopic } from './types';

/* settings().questionSource of app.js */
export type QuestionSource = 'both' | 'previous' | 'practice';

export interface Count {
  key: string;
  n: number;
}

const shown = (src: QuestionSource): SourceIndex[] => (src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1]);
const total = (pair: [number, number], vis: SourceIndex[]) => vis.reduce<number>((a, k) => a + pair[k], 0);
const first = (pair: [number, number], vis: SourceIndex[]) =>
  Math.min(...vis.map(k => (pair[k] < 0 ? Infinity : pair[k])));

/* most first, ties in the order the questions come in the bank: the order app.js's Map + stable sort gave */
const ranked = (rows: { key: string; n: number; at: number }[]): Count[] =>
  rows.filter(r => r.n > 0).sort((a, b) => b.n - a.n || a.at - b.at).map(({ key, n }) => ({ key, n }));

/* app.js topics(): [topic, visible question count], most first */
export const mcqTopicCounts = (index: DataIndex, src: QuestionSource): Count[] => {
  const vis = shown(src);
  return ranked(index.mcq.topics.map(t => ({
    key: t.topic,
    n: t.subs.reduce((a, s) => a + total(s.n, vis), 0),
    at: Math.min(...t.subs.map(s => first(s.at, vis))),
  })));
};

/* topicScreen()'s subtopic tiles: [sub, visible question count], most first */
export const mcqSubCounts = (topic: McqTopic, src: QuestionSource): Count[] => {
  const vis = shown(src);
  return ranked(topic.subs.map(s => ({ key: s.sub, n: total(s.n, vis), at: first(s.at, vis) })));
};

/* app.js examSubs(topic): subtopics that have at least one question in the exam pool */
export const examSubs = (topic: McqTopic, src: QuestionSource): string[] => {
  const vis = shown(src);
  return topic.subs.filter(s => total(s.e, vis) > 0).map(s => s.sub);
};

/* app.js poolBySub() as ids, from pool.json: topic + SEP + sub -> the visible gradable ids */
export const visiblePool = (pool: Pool, src: QuestionSource): Map<string, string[]> => {
  const vis = shown(src), m = new Map<string, string[]>();
  for (const [topic, subs] of Object.entries(pool))
    for (const [sub, pair] of Object.entries(subs)) {
      const ids = vis.flatMap(k => pair[k]);
      if (ids.length) m.set(subKey(topic, sub), ids);
    }
  return m;
};

export const mcqCount = (topic: McqTopic, src: QuestionSource): number =>
  topic.subs.reduce((a, s) => a + total(s.n, shown(src)), 0);

export const gradableCount = (topic: McqTopic, src: QuestionSource): number =>
  topic.subs.reduce((a, s) => a + total(s.g, shown(src)), 0);

/* visibleBank().length */
export const visibleMcqCount = (index: DataIndex, src: QuestionSource): number =>
  index.mcq.topics.reduce((a, t) => a + mcqCount(t, src), 0);

export const findMcqTopic = (index: DataIndex, topic: string): McqTopic | undefined =>
  index.mcq.topics.find(t => t.topic === topic);

export const findWrittenTopic = (index: DataIndex, topic: string): WrittenTopic | undefined =>
  index.written.topics.find(t => t.topic === topic);

/* app.js wTopics(): [topic, count], most first */
export const writtenTopicCounts = (index: DataIndex): Count[] =>
  ranked(index.written.topics.map((t, at) => ({ key: t.topic, n: t.n, at })));

/* writtenTopic()'s subtopic rows: [sub, count], most first */
export const writtenSubCounts = (topic: WrittenTopic): Count[] =>
  ranked(topic.subs.map((s, at) => ({ key: s.sub, n: s.n, at })));

/* app.js BY_ID / W_BY_ID without the question text: which topic (and source) an id is in */
export const mcqIdMap = (ids: IdIndex): Map<string, { topic: string; source: Source }> => {
  const src: Source[] = ['previous', 'practice'];
  return new Map(ids.mcq.map(([id, t, s]) => [id, { topic: ids.topics[t], source: src[s] }]));
};

export const writtenIdMap = (ids: IdIndex): Map<string, string> =>
  new Map(ids.written.map(([id, t]) => [id, ids.topics[t]]));

export const isShown = (source: Source, src: QuestionSource): boolean => src === 'both' || src === source;

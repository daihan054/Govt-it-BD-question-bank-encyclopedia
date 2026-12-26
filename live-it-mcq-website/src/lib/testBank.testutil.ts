/// <reference types="node" />
import { rng } from './exam';

export interface TestQ {
  id: string;
  topic: string;
  sub: string;
  q: string;
  options: string[];
  answer: number | null;
  source: string;
  exams: string[];
  conflict?: boolean;
}

export interface TestW {
  id: string;
  topic: string;
  sub: string;
  q: string;
  asked: number;
  exams: string[];
}

const TOPICS = ['database', 'computer-networks', 'operating-system', 'data-structure', 'algorithm', 'oop', 'c-programming', 'cloud-computing', 'gk', 'bangla', 'english', 'math'];
const EXAMS = ['BB AD 12-05-2023', 'BPSC Programmer 2019', 'Sonali Bank 01.02.24', 'DBBL 2025', 'Mystery exam'];

export function testBank(n = 900): TestQ[] {
  const r = rng('bank');
  return Array.from({ length: n }, (_, i) => {
    const topic = TOPICS[Math.floor(r() * TOPICS.length)];
    const opts = 1 + Math.floor(r() * 4);
    const answer = r() < 0.05 ? null : Math.floor(r() * opts);
    const q: TestQ = {
      id: 'q' + i, topic, sub: topic + ' sub ' + Math.floor(r() * 5), q: 'Question ' + i, options: Array.from({ length: opts }, (_, k) => 'o' + k),
      answer, source: r() < 0.8 ? 'previous' : 'practice', exams: EXAMS.filter(() => r() < 0.3),
    };
    if (r() < 0.03) q.conflict = true;
    return q;
  });
}

export function testWritten(n = 300): TestW[] {
  const r = rng('written');
  return Array.from({ length: n }, (_, i) => {
    const topic = TOPICS[Math.floor(r() * TOPICS.length)];
    return { id: 'w' + i, topic, sub: topic + ' ws ' + Math.floor(r() * 4), q: 'Written ' + i + '\nline two', asked: 1 + Math.floor(r() * 3), exams: [] };
  });
}

export function seededMath(seed: string): Math {
  const m = Object.create(Math) as Math & { random: () => number };
  m.random = rng(seed);
  return m;
}

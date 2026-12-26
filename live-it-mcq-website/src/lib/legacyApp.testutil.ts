/// <reference types="node" />
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const CANDIDATES = ['../../app.js', '../../legacy/app.js'].map(p => fileURLToPath(new URL(p, import.meta.url)));

let lines: string[] | null = null;
const source = (): string[] => {
  if (!lines) {
    const file = CANDIDATES.find(p => existsSync(p));
    if (!file) throw new Error('app.js not found');
    lines = readFileSync(file, 'utf8').split('\n');
  }
  return lines as string[];
};

function extract(name: string): string {
  const src = source();
  const i = src.findIndex(l => l.startsWith(`function ${name}(`) || l.startsWith(`async function ${name}(`) || l.startsWith(`const ${name} =`));
  if (i < 0) throw new Error(`app.js has no top-level ${name}`);
  let j = i;
  while (j + 1 < src.length && !/^[^\s}\])]/.test(src[j + 1])) j++;
  return src.slice(i, j + 1).join('\n');
}

export function legacy<T = Record<string, (...args: any[]) => any>>(names: string[], env: Record<string, unknown> = {}): T {
  const body = names.map(extract).join('\n') + `\nreturn { ${names.join(', ')} };`;
  return new Function(...Object.keys(env), body)(...Object.values(env)) as T;
}

/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { legacy } from '../../lib/legacyApp.testutil';

/* md() of the old app (legacy/app.js) with the marked and KaTeX builds it ships (legacy/vendor/): raw HTML is shown
   as text, only http(s) and repo links and images pass, and a maths placeholder cannot be forged into an attribute. */

const LEGACY = fileURLToPath(new URL('../../../legacy/', import.meta.url));

function umd<T>(file: string, name: string): T {
  const sandbox: Record<string, unknown> = {};
  sandbox.self = sandbox;
  runInNewContext(readFileSync(LEGACY + file, 'utf8'), sandbox);
  return sandbox[name] as T;
}

type Marked = { use(o: unknown): void; parse(s: string): string };
const marked = umd<Marked>('vendor/marked.min.js', 'marked');
const katex = umd<unknown>('vendor/katex.min.js', 'katex');
const app = readFileSync(LEGACY + 'app.js', 'utf8');
const setup = app.slice(app.indexOf('marked.use({'), app.indexOf('} });', app.indexOf('marked.use({')) + 5);
const { esc } = legacy<{ esc(s: string): string }>(['esc']);
new Function('marked', 'esc', setup)(marked, esc);
const { md } = legacy<{ md(s: string): string }>(['md'], { marked, katex });

test('raw HTML in a question is shown as text', () => {
  const out = md('a <img src=x onerror=alert(1)> b\n\n<script>alert(1)</script>');
  assert.ok(!/<img|<script/i.test(out), out);
  assert.match(out, /&lt;img/);
});

test('only http(s) and repo links and images pass, with noopener noreferrer', () => {
  assert.match(md('[a](https://example.org)'), /<a href="https:\/\/example\.org" target="_blank" rel="noopener noreferrer">a<\/a>/);
  for (const bad of ['[a](javascript:alert(1))', '[a](data:text/html,x)', '![a](javascript:alert(1))', '![a](data:image/png;base64,x)']) {
    const out = md(bad);
    assert.ok(!/<a |<img |javascript:|data:/i.test(out), out);
  }
  assert.match(md('![x](repo/a.png)'), /<img src="repo\/a\.png" alt="x" loading="lazy">/);
});

test('maths still renders', () => {
  assert.match(md('$x^2$ and $$y$$'), /class="katex"/);
});

test('a forged maths placeholder cannot reach an attribute', () => {
  for (const forged of ['@@M0@@', '@@Mabc12345x0@@']) {
    for (const text of [`[x](https://e.org/${forged}) $a$`, `![${forged}](https://e.org/i.png) $a$`, `[x](https://e.org/a "${forged}") $a$`]) {
      const out = md(text);
      const tags = out.match(/<(a|img)\b[^>]*>/g) || [];
      assert.ok(tags.every(t => !t.includes('katex')), out);
    }
  }
});

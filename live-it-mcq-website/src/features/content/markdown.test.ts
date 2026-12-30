/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderMarkdown } from '../../components/markdownRender';

test('maths renders, and a placeholder can never be forged or land inside a tag', () => {
  const html = renderMarkdown('Area $x^2$ and $$y$$', '/base');
  assert.match(html, /class="katex/);
  assert.doesNotMatch(html, /@@M/);
  const forged = renderMarkdown('$a$ [link](https://e.example/@@M0@@) ![@@M0@@](https://e.example/i.png) @@M0@@', '/base');
  assert.doesNotMatch(forged, /href="[^"]*katex/);
  assert.doesNotMatch(forged, /alt="[^"]*katex/);
  assert.equal((forged.match(/class="katex"/g) || []).length, 1);
  const inLink = renderMarkdown('$z$ [see $q$](https://e.example/$q$)', '/base');
  assert.doesNotMatch(inLink, /<a[^>]*<span/);
});

test('raw HTML and script links stay inert', () => {
  const html = renderMarkdown('<img src=x onerror=alert(1)> [x](javascript:alert(1)) <svg onload=alert(1)>', '/base');
  assert.doesNotMatch(html, /<img[^>]*onerror/);
  assert.doesNotMatch(html, /<svg/);
  assert.doesNotMatch(html, /href="javascript:/);
});

test('a document renders its plain table, line break, sub/sup, bold and underline tags, rebuilt without attributes', () => {
  const table = '<table>\n<tr><th>Topic</th><th>Steps</th></tr>\n<tr><td rowspan="32" align="center" onclick="alert(1)"><strong>GK</strong></td>'
    + '<td colspan=2 style="x">Step 1<br>Step 2 &amp; 3</td></tr>\n</table>';
  const html = renderMarkdown(table, '/base', undefined, true);
  assert.match(html, /<table>\s*<tr><th>Topic<\/th><th>Steps<\/th><\/tr>\s*<tr><td rowspan="32"><strong>GK<\/strong><\/td><td colspan="2">Step 1<br>Step 2 &amp; 3<\/td><\/tr>\s*<\/table>/);
  assert.doesNotMatch(html, /onclick|style=|align=|&amp;amp;/);
  const inline = renderMarkdown('| a | b |\n|---|---|\n| x<br>y | σ<sub>c1</sub> 10<sup>9</sup> <u>id</u> |', '/base', undefined, true);
  assert.match(inline, /<td>x<br>y<\/td>/);
  assert.match(inline, /σ<sub>c1<\/sub> 10<sup>9<\/sup> <u>id<\/u>/);
});

test('in a document every other tag stays text, and questions keep all raw HTML as text', () => {
  const bad = '<img src=x onerror=alert(1)> <svg onload=alert(1)> <script>alert(1)</script> <a href="javascript:x">a</a> <iframe src=x>'
    + ' <td rowspan="1 onmouseover=alert(1)">t</td> <strong onmouseover=alert(1)>s</strong> Test<Integer> <i>i</i> <b>b</b> $x$';
  const doc = renderMarkdown(bad, '/base', undefined, true);
  assert.doesNotMatch(doc, /<(img|svg|script|a|iframe|i|b|integer)\b/i);
  assert.doesNotMatch(doc, /<[^>]*(onerror|onload|onmouseover|href=)/i);
  assert.match(doc, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(doc, /<td>t<\/td>/);
  assert.match(doc, /<strong>s<\/strong>/);
  assert.equal((doc.match(/class="katex"/g) || []).length, 1);
  const forged = renderMarkdown('$a$ <td rowspan="@@M0@@">x</td> <sub>@@M0@@</sub>', '/base', undefined, true);
  assert.doesNotMatch(forged, /<td[^>]*katex/);
  const question = renderMarkdown('<i> x<br>y <sub>2</sub> <table><tr><td>a</td></tr></table>', '/base');
  assert.doesNotMatch(question, /<(i|br|sub|table|td)>/);
  assert.match(question, /&lt;sub&gt;2&lt;\/sub&gt;/);
});

test('in a document money, jQuery and parser stacks stay text, real maths still renders', () => {
  const katexes = (s: string) => (s.match(/class="katex"/g) || []).length;
  for (const text of ['weight 8.98 for $235 and weight 9.98 for $225, so', 'Potato $0.24, tomato $0.76', 'among $.ajax(), $.get()',
    '| $ E + | id $ | shift |', 'absolute `$A$1` stays; **$A$1** (absolute) | stays `$A$1` |', 'risk A (0.2 × $100K = $20K)']) {
    assert.equal(katexes(renderMarkdown(text, '/base', undefined, true)), 0, text);
    assert.ok(katexes(renderMarkdown(text, '/base')) > 0 || text.startsWith('absolute'), 'questions keep the old rule: ' + text);
  }
  assert.equal(katexes(renderMarkdown('Area $x^2$, $\\{a\\}$, $$\\frac{1}{2}$$ and $N$-th', '/base', undefined, true)), 4);
});

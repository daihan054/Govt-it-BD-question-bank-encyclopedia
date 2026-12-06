// Shared helpers for exam.html and index.html (styling lives in ui.css)
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
function fmt(text) {              // question text: ``` fences, `inline`, newlines
  const out = []; let code = null;
  for (const line of String(text).split('\n')) {
    if (line.trim().startsWith('```')) {
      if (code === null) code = []; else { out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); code = null; }
    } else if (code !== null) code.push(line);
    else out.push('<div>' + (inline(line) || '&nbsp;') + '</div>');
  }
  if (code !== null) out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>');
  return out.join('');
}
const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60;
  return (h ? h + ':' + String(m).padStart(2,'0') : m) + ':' + String(x).padStart(2,'0'); };
const r2 = x => Math.round(x * 100) / 100;
async function getJSON(url) { const r = await fetch(url, {cache:'no-store'}); if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }

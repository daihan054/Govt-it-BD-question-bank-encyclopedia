'use strict';
const $ = s => document.querySelector(s);
const app = $('#app'), bar = $('#bar');
let BANK = [], BY_ID = new Map(), STATE = { results: [], practice: [], bookmarks: [], settings: {} };
let LIST = [], timer = null;

const GENERAL = ['gk', 'bangla', 'english', 'math'];
const NAMES = {
  'ai-and-ml': 'AI & ML', algorithm: 'Algorithm', bangla: 'বাংলা', 'c-programming': 'C Programming',
  'cloud-computing': 'Cloud Computing', 'compiler-and-toc': 'Compiler & TOC', 'computer-fundamental': 'Computer Fundamentals',
  'computer-network-security': 'Network Security', 'computer-networks': 'Computer Networks', 'data-structure': 'Data Structure',
  database: 'Database', dld: 'Digital Logic Design', 'electrical-and-electronics': 'Electrical & Electronics', english: 'English',
  gk: 'সাধারণ জ্ঞান', math: 'গণিত ও IQ', 'mechanical-engineering': 'Mechanical', 'microprocessor-and-computer-architecture': 'Microprocessor & Architecture',
  'ms-office': 'MS Office', oop: 'OOP', 'operating-system': 'Operating System', 'programming-languages': 'Programming Languages',
  'software-engineering': 'Software Engineering', 'web-technology': 'Web Technology'
};
const tn = t => NAMES[t] || t;
const LETTERS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ'];

const IT_QUOTA = { database: 8, 'computer-networks': 7, 'operating-system': 6, 'data-structure': 6, 'software-engineering': 6,
  algorithm: 5, oop: 5, 'computer-network-security': 5, 'web-technology': 4, 'microprocessor-and-computer-architecture': 4,
  dld: 4, 'c-programming': 3, 'computer-fundamental': 2, 'cloud-computing': 2, 'ai-and-ml': 2, 'electrical-and-electronics': 1 };
const PRESETS = {
  daily: { title: 'আজকের IT Model Test', minutes: 40, quota: scale(IT_QUOTA, 50), daily: true },
  general: { title: 'আজকের General Test', minutes: 25, quota: { gk: 10, bangla: 8, english: 8, math: 4 }, daily: true },
  bbad: { title: 'Full Model Test — BB AD (ICT) pattern', minutes: 100, quota: Object.assign({}, IT_QUOTA, { gk: 10, math: 20 }) },
  mixed: { title: 'Full Model Test — Govt IT mixed', minutes: 90, quota: Object.assign(scale(IT_QUOTA, 60), { bangla: 10, english: 10, gk: 10, math: 10 }) }
};
function scale(quota, total) {
  const sum = Object.values(quota).reduce((a, b) => a + b, 0), out = {};
  const parts = Object.entries(quota).map(([k, v]) => [k, v * total / sum]);
  parts.forEach(([k, v]) => out[k] = Math.floor(v));
  let left = total - Object.values(out).reduce((a, b) => a + b, 0);
  parts.sort((a, b) => (b[1] % 1) - (a[1] % 1)).forEach(([k]) => { if (left > 0) { out[k]++; left--; } });
  return out;
}

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
marked.use({ gfm: true, renderer: {
  html: h => esc(h),                       // questions about HTML must show their tags
  link: (href, title, text) => /^https?:/i.test(href) ? `<a href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : text,
  image: (href, title, text) => /^(\/repo\/|https?:)/.test(href) ? `<img src="${esc(href)}" alt="${esc(text)}" loading="lazy">` : esc(text)
} });
function md(text) {
  const math = [];
  const safe = String(text).replace(/(```[\s\S]*?```|`[^`\n]*`)|\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\n\\])+?)\$/g, (m, code, block, one) => {
    if (code) return code;
    math.push(katex.renderToString(block || one, { throwOnError: false, displayMode: !!block }));
    return `@@M${math.length - 1}@@`;
  });
  return '<div class="md">' + marked.parse(safe).replace(/@@M(\d+)@@/g, (m, i) => math[+i]) + '</div>';
}
const ymd = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const addDays = (d, n) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600); return (h ? h + ':' : '') + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const r2 = x => Math.round(x * 100) / 100;
const settings = () => Object.assign({ correct: 1, wrong: 0.25, cut: 50, examDate: '', practiceSet: true }, STATE.settings);
const gradable = q => q.answer !== null && q.options.length > 1;
const examPool = () => BANK.filter(q => gradable(q) && !q.conflict && (settings().practiceSet || q.source === 'previous'));
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
async function post(url, data) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
const failed = () => alert('সেভ করা যায়নি। start-exam.bat-এর কালো window-টা চালু আছে কিনা দেখুন।');

/* ---------- history: wrong / skipped questions and spaced revision ---------- */
const GAPS = [1, 3, 7, 21];
function progress() {
  const events = [];
  STATE.results.forEach(r => r.answers.forEach(a => events.push({ id: a.id, status: a.status, at: r.submitted_at })));
  STATE.practice.forEach(p => events.push(p));
  events.sort((a, b) => a.at < b.at ? -1 : 1);
  const map = new Map();
  for (const e of events) {
    const h = map.get(e.id) || { seen: 0, wrong: 0, step: -1, due: null };
    const day = ymd(new Date(e.at));
    h.seen++;
    if (e.status !== 'correct') { h.wrong++; h.step = 0; h.due = addDays(day, GAPS[0]); }
    else if (h.due && day >= h.due) { h.step++; h.due = h.step < GAPS.length ? addDays(day, GAPS[h.step]) : null; }
    map.set(e.id, h);
  }
  return map;
}
const pending = () => [...progress()].filter(([id, h]) => h.due && BY_ID.has(id));
const dueToday = () => pending().filter(([, h]) => h.due <= ymd()).map(([id]) => BY_ID.get(id));

/* ---------- question card ---------- */
function card(q, n, extra = {}) {
  const marked = STATE.bookmarks.includes(q.id), view = extra.view;
  const opts = q.options.map((o, i) => {
    let cls = '';
    if (extra.sel === i) cls = 'sel';
    if (view) cls = i === q.answer ? 'right' : i === extra.chosen ? 'wrong' : '';
    return `<div class="opt ${cls}" role="button" tabindex="0" data-i="${i}"><span class="dot">${LETTERS[i]}</span><span>${md(o)}</span></div>`;
  }).join('');
  return `<div class="q" data-id="${q.id}" data-n="${n}">
    <div class="qhead"><div class="row"><b>প্রশ্ন ${n}</b>${q.topic ? `<span class="pill">${esc(tn(q.topic))}</span>` : ''}
      ${q.conflict ? '<span class="pill warn">⚠ দুই জায়গায় দুই রকম উত্তর, যাচাই করুন</span>' : ''}</div>
      <button class="star ${marked ? 'on' : ''}" title="পছন্দের তালিকা">★</button></div>
    ${md(q.q)}${opts}
    <div class="after">${view ? answerBlock(q) : ''}</div></div>`;
}
function answerBlock(q) {
  const right = q.answer !== null && q.answer !== undefined ? `${LETTERS[q.answer]}) ${md(q.options[q.answer])}` : md(q.answerText || '—');
  const tags = (q.exams || []).map(e => `<span class="pill">${esc(e)}</span>`).join(' ');
  return `<div class="expl"><b>সঠিক উত্তর:</b> ${right}${q.explanation ? md(q.explanation) : ''}<div class="row">${tags}</div></div>`;
}
app.addEventListener('click', e => {
  const star = e.target.closest('.star'); if (!star) return;
  const id = star.closest('.q').dataset.id, set = new Set(STATE.bookmarks);
  set.has(id) ? set.delete(id) : set.add(id);
  STATE.bookmarks = [...set]; star.classList.toggle('on');
  post('/api/bookmarks', STATE.bookmarks).catch(failed);
});
app.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('opt')) { e.preventDefault(); e.target.click(); } });

/* ---------- practice: answer and see the result at once ---------- */
function practice(title, list, page = 0) {
  const size = 20, pages = Math.max(1, Math.ceil(list.length / size));
  const part = list.slice(page * size, (page + 1) * size);
  app.innerHTML = `<h1>${esc(title)}</h1><p class="mut">${list.length} টি প্রশ্ন · option-এ click করলেই উত্তর দেখাবে</p>
    <div class="row" style="margin:10px 0">${list.some(gradable) ? '<button class="primary" id="asExam">এগুলো দিয়ে পরীক্ষা দিন</button>' : ''}</div>
    <div id="qs">${part.map((q, i) => card(q, page * size + i + 1)).join('') || '<p class="mut">এখানে কোনো প্রশ্ন নেই।</p>'}</div>
    ${part.filter(q => !gradable(q)).length ? '<p class="mut">যেসব প্রশ্নে বাছাই করার option নেই, সেগুলোতে click করে উত্তর দেখুন।</p>' : ''}
    <div class="row between"><button id="prev" ${page ? '' : 'disabled'}>← আগের</button><span>${page + 1} / ${pages}</span><button id="next" ${page + 1 < pages ? '' : 'disabled'}>পরের →</button></div>`;
  window.scrollTo(0, 0);
  $('#prev').onclick = () => practice(title, list, page - 1);
  $('#next').onclick = () => practice(title, list, page + 1);
  if ($('#asExam')) $('#asExam').onclick = () => {
    const chosen = shuffle(list.filter(gradable)).slice(0, 100);
    startExam({ id: 'custom', title, minutes: Math.ceil(chosen.length * 0.8), questions: chosen });
  };
  part.forEach((q, k) => {
    const el = $('#qs').children[k];
    if (!gradable(q)) {
      const b = document.createElement('button'); b.textContent = 'উত্তর দেখুন';
      b.onclick = () => { el.querySelector('.after').innerHTML = answerBlock(q); b.remove(); };
      el.appendChild(b); return;
    }
    let done = false;
    el.addEventListener('click', e => {
      const o = e.target.closest('.opt'); if (!o || done) return;
      done = true;
      const i = +o.dataset.i, opts = el.querySelectorAll('.opt');
      opts[q.answer].classList.add('right');
      if (i !== q.answer) o.classList.add('wrong');
      el.querySelector('.after').innerHTML = answerBlock(q);
      const event = { id: q.id, status: i === q.answer ? 'correct' : 'wrong', at: new Date().toISOString() };
      STATE.practice.push(event); post('/api/practice', [event]).catch(failed);
    });
  });
}

/* ---------- build an exam ---------- */
function pick(quota, seed) {
  const r = seed ? rng(seed) : Math.random, hist = seed ? null : progress(), pool = examPool(), out = [];
  for (const [topic, k] of Object.entries(quota)) {
    let list = shuffle(pool.filter(q => q.topic === topic), r);
    if (hist) list.sort((a, b) => (hist.has(a.id) ? 1 : 0) - (hist.has(b.id) ? 1 : 0));   // unseen questions first
    out.push(...list.slice(0, k));
  }
  return out;
}
function presetExam(key) {
  const p = PRESETS[key], id = p.daily ? `${key}-${ymd()}` : key;
  return { id, title: p.daily ? `${p.title} (${ymd()})` : p.title, minutes: p.minutes, questions: pick(p.quota, p.daily ? id : null) };
}

/* ---------- exam ---------- */
const SAVED = 'livemcq-running';
const running = () => { try { return JSON.parse(localStorage.getItem(SAVED)); } catch (e) { return null; } };
const keep = s => { try { localStorage.setItem(SAVED, JSON.stringify(s)); } catch (e) { /* private mode */ } };
const drop = () => { try { localStorage.removeItem(SAVED); } catch (e) { /* ignore */ } };

function startExam(exam) {
  if (!exam.questions.length) return alert('এই বাছাইয়ে কোনো প্রশ্ন নেই।');
  const old = running();
  if (old && !confirm('আরেকটি পরীক্ষা চলছে। সেটা বাতিল করে নতুনটা শুরু করবেন?')) { location.hash = '#/exam'; return; }
  const s = settings();
  keep({ id: exam.id, title: exam.title, minutes: exam.minutes, ids: exam.questions.map(q => q.id),
         marks: { correct: +s.correct, wrong: -Math.abs(+s.wrong) }, startedAt: Date.now(), answers: {} });
  if (location.hash === '#/exam') route(); else location.hash = '#/exam';
}
function examScreen() {
  const S = running();
  if (!S) { location.hash = '#/'; return; }
  const qs = S.ids.map(id => BY_ID.get(id)).filter(Boolean);
  app.innerHTML = `<h1>${esc(S.title)}</h1><p class="mut">${qs.length} প্রশ্ন · ${S.minutes} মিনিট · সঠিক +${S.marks.correct} · ভুল ${S.marks.wrong} · একই option আবার চাপলে উত্তর মুছে যায়</p>
    <div id="qs" style="margin-top:12px">${qs.map((q, i) => card(q, i + 1, { sel: S.answers[q.id] })).join('')}</div>`;
  bar.innerHTML = `<span id="timer"></span><span id="count"></span><button class="primary" id="submit">Submit</button><button id="cancel">বাতিল</button>`;
  const count = () => $('#count').textContent = `${Object.keys(S.answers).length} / ${qs.length}`;
  $('#qs').onclick = e => {
    const o = e.target.closest('.opt'); if (!o) return;
    const el = o.closest('.q'), id = el.dataset.id, i = +o.dataset.i;
    if (S.answers[id] === i) delete S.answers[id]; else S.answers[id] = i;
    el.querySelectorAll('.opt').forEach((x, k) => x.classList.toggle('sel', S.answers[id] === k));
    keep(S); count();
  };
  const tick = () => {
    const left = S.minutes * 60 - (Date.now() - S.startedAt) / 1000;
    $('#timer').textContent = fmtTime(left);
    $('#timer').classList.toggle('low', left < 120);
    if (left <= 0) finish(S, qs, true);
  };
  $('#submit').onclick = () => { if (confirm(`${qs.length - Object.keys(S.answers).length} টি প্রশ্ন বাকি আছে। Submit করবেন?`)) finish(S, qs, false); };
  $('#cancel').onclick = () => { if (confirm('পরীক্ষাটা বাতিল করবেন? কিছুই সেভ হবে না।')) { drop(); location.hash = '#/'; } };
  window.scrollTo(0, 0); count();
  timer = setInterval(tick, 500); tick();
}
async function finish(S, qs, auto) {
  clearInterval(timer); bar.innerHTML = ''; drop();
  const answers = qs.map((q, i) => {
    const chosen = S.answers[q.id] === undefined ? null : S.answers[q.id];
    return { id: q.id, n: i + 1, topic: q.topic, chosen, correct_idx: q.answer,
             status: chosen === null ? 'skipped' : chosen === q.answer ? 'correct' : 'wrong', q: q.q, options: q.options };
  });
  const count = st => answers.filter(a => a.status === st).length;
  const correct = count('correct'), wrong = count('wrong');
  const res = {
    exam_id: S.id, exam_title: S.title, submitted_at: new Date().toISOString(),
    time_used_sec: Math.round(Math.min(S.minutes * 60, (Date.now() - S.startedAt) / 1000)), time_limit_sec: S.minutes * 60,
    auto_submitted: auto, marks: S.marks, score: r2(correct * S.marks.correct + wrong * S.marks.wrong),
    max_score: r2(qs.length * S.marks.correct), correct, wrong, skipped: count('skipped'), answers
  };
  STATE.results.push(res);
  try { res.file = (await post('/api/results', res)).saved; } catch (e) { keep(S); failed(); STATE.results.pop(); return route(); }
  location.hash = '#/result/' + encodeURIComponent(res.file);
}

function resultScreen(file) {
  const res = STATE.results.find(r => r.file === file);
  if (!res) { location.hash = '#/results'; return; }
  const pct = res.max_score ? Math.round(res.score / res.max_score * 100) : 0, cut = +settings().cut;
  const topics = {};
  res.answers.forEach(a => { const t = topics[a.topic] || (topics[a.topic] = { n: 0, ok: 0 }); t.n++; if (a.status === 'correct') t.ok++; });
  const rows = Object.entries(topics).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, v]) =>
    `<tr><td>${esc(tn(t))}</td><td>${v.ok}/${v.n}</td><td><div class="meter"><i style="width:${v.ok / v.n * 100}%"></i></div></td></tr>`).join('');
  app.innerHTML = `<div class="card"><h1>${esc(res.exam_title)}</h1>
      <p class="mut">${new Date(res.submitted_at).toLocaleString()}${res.auto_submitted ? ' · সময় শেষে auto submit' : ''}</p>
      <div class="tiles"><div><b>${res.score}/${res.max_score}</b>নম্বর</div><div><b>${res.correct}</b>সঠিক</div><div><b>${res.wrong}</b>ভুল</div>
        <div><b>${res.skipped}</b>বাদ</div><div><b>${fmtTime(res.time_used_sec)}</b>সময়</div></div>
      <p><b>${pct >= cut ? '✅ Target পূরণ হয়েছে' : '❌ Target থেকে পিছিয়ে'}</b> — আপনি ${pct}%, target ${cut}%</p></div>
    <div class="card"><h2>Topic অনুযায়ী (দুর্বলটা আগে)</h2><table class="t">${rows}</table></div>
    <div class="row" style="margin-bottom:10px">${['wrong', 'skipped', 'correct', 'all'].map(f => `<button data-f="${f}">${{ wrong: 'ভুল', skipped: 'বাদ', correct: 'সঠিক', all: 'সব' }[f]}</button>`).join('')}</div>
    <div id="qs"></div>`;
  const draw = f => {
    app.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('primary', b.dataset.f === f));
    $('#qs').innerHTML = res.answers.filter(a => f === 'all' || a.status === f).map(a => {
      const now = BY_ID.get(a.id) || {};
      const q = { id: a.id, topic: a.topic, q: a.q || now.q || '(প্রশ্নটি আর bank-এ নেই)', options: a.options || now.options || [],
                  answer: a.correct_idx, explanation: now.explanation, exams: now.exams };
      return card(q, a.n, { view: true, chosen: a.chosen });
    }).join('') || '<p class="mut">কিছু নেই।</p>';
  };
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => draw(b.dataset.f));
  draw(res.wrong ? 'wrong' : 'all');
  window.scrollTo(0, 0);
}

/* ---------- home ---------- */
const tile = (href, title, note) => `<a class="tile" href="${href}"><b>${title}</b><small>${note}</small></a>`;
function home() {
  const today = ymd(), s = settings();
  const done = new Set(STATE.results.map(r => r.exam_id));
  const practised = STATE.practice.filter(p => ymd(new Date(p.at)) === today).length;
  const examsToday = STATE.results.filter(r => ymd(new Date(r.submitted_at)) === today).length;
  const left = s.examDate ? days(today, s.examDate) : null;
  const plan = routine(), now = plan && plan.find(p => p.date === today);
  const due = dueToday().length;
  app.innerHTML = `${running() ? '<div class="card row between"><b>একটি পরীক্ষা চলছে</b><a class="btn primary" href="#/exam">ফিরে যান</a></div>' : ''}
    <div class="card"><div class="row between"><div><h1>আজকের কাজ</h1>
      <p class="mut">পরীক্ষা দিয়েছেন ${examsToday} টি · practice ${practised} টি · revision বাকি ${due} টি${left !== null && left >= 0 ? ` · পরীক্ষার বাকি <b>${left}</b> দিন` : ''}</p></div>
      ${now ? `<a class="btn primary" href="#/topic/${now.topic}">আজকের topic: ${esc(tn(now.topic))}</a>` : '<a class="btn" href="#/routine">রুটিন বানান</a>'}</div></div>
    <div class="band">Exam Section</div><div class="grid">
      ${tile('#/preset/daily', 'আজকের IT Model Test' + (done.has('daily-' + today) ? ' ✓' : ''), '৫০ প্রশ্ন · ৪০ মিনিট')}
      ${tile('#/preset/general', 'আজকের General Test' + (done.has('general-' + today) ? ' ✓' : ''), 'GK, বাংলা, English, গণিত · ৩০ প্রশ্ন')}
      ${tile('#/preset/bbad', 'Full Model Test (BB AD)', '১০০ প্রশ্ন · ১০০ মিনিট')}
      ${tile('#/preset/mixed', 'Full Model Test (Govt IT)', '১০০ প্রশ্ন · ৯০ মিনিট')}
      ${(STATE.exams || []).map(e => tile('#/saved/' + e.id, esc(e.title) + (done.has(e.id) ? ' ✓' : ''), `যাচাই করে সেভ করা · ${e.ids.length} প্রশ্ন · ${e.minutes} মিনিট`)).join('')}
      ${tile('#/custom', 'Custom Exam', 'নিজের মতো topic ও প্রশ্ন সংখ্যা')}
    </div>
    <div class="band">Study Section</div><div class="grid">
      ${tile('#/subjects', 'সাবজেক্ট কেয়ার', 'topic ও subtopic ধরে practice')}
      ${tile('#/jobs', 'জব সল্যুশন', 'আগের নির্দিষ্ট পরীক্ষার প্রশ্ন')}
      ${tile('#/wrong', 'ভুল ও বাদ দেওয়া', `আজ revision: ${due} টি`)}
      ${tile('#/favorites', 'পছন্দের প্রশ্ন', `${STATE.bookmarks.length} টি`)}
      ${tile('#/routine', 'রুটিন', 'পরীক্ষার তারিখ ধরে পড়ার পরিকল্পনা')}
      ${tile('#/search', 'স্মার্ট সার্চ', `${BANK.length} টি প্রশ্নে খুঁজুন`)}
      ${tile('#/results', 'রেজাল্ট ও অগ্রগতি', `${STATE.results.length} টি পরীক্ষা`)}
      ${tile('#/settings', 'সেটিংস', 'নম্বর, target, পরীক্ষার তারিখ')}
    </div>`;
}

/* ---------- subjects, jobs, custom ---------- */
const topics = () => {
  const m = new Map();
  BANK.forEach(q => m.set(q.topic, (m.get(q.topic) || 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
};
function subjects() {
  const group = (title, list) => `<div class="band">${title}</div><div class="grid">${list.map(([t, n]) => tile('#/topic/' + t, esc(tn(t)), n + ' টি প্রশ্ন')).join('')}</div>`;
  app.innerHTML = group('IT বিষয়', topics().filter(([t]) => !GENERAL.includes(t))) + group('General', topics().filter(([t]) => GENERAL.includes(t)));
}
function topicScreen(topic, sub) {
  const list = BANK.filter(q => q.topic === topic);
  if (sub !== undefined) return practice(`${tn(topic)} — ${sub || 'সব প্রশ্ন'}`, sub ? list.filter(q => q.sub === sub) : list);
  const subs = new Map();
  list.forEach(q => subs.set(q.sub, (subs.get(q.sub) || 0) + 1));
  app.innerHTML = `<h1>${esc(tn(topic))}</h1><div class="grid" style="margin-top:12px">${tile(`#/topic/${topic}/`, 'সব প্রশ্ন', list.length + ' টি')}
    ${[...subs].sort((a, b) => b[1] - a[1]).map(([s, n]) => tile(`#/topic/${topic}/${encodeURIComponent(s)}`, esc(s), n + ' টি')).join('')}</div>`;
}
function examList() {
  const m = new Map();
  BANK.forEach(q => q.exams.forEach(e => { if (!m.has(e)) m.set(e, []); m.get(e).push(q); }));
  const date = name => {
    let x = name.match(/(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4}|\d{2})\b/);
    if (x) return `${x[3].length === 2 ? '20' + x[3] : x[3]}-${x[2].padStart(2, '0')}-${x[1].padStart(2, '0')}`;
    x = name.match(/\b20\d\d\b/g);
    return x ? x[x.length - 1] + '-00-00' : '';
  };
  return [...m].sort((a, b) => date(b[0]).localeCompare(date(a[0])) || a[0].localeCompare(b[0]));
}
function jobs(name) {
  const all = examList();
  if (name !== undefined) return practice(name, (all.find(([n]) => n === name) || [0, []])[1]);
  app.innerHTML = `<h1>জব সল্যুশন</h1><p class="mut">${all.length} টি পরীক্ষা, নতুনটা আগে। bank-এ যতগুলো MCQ আছে ততগুলোই দেখাবে।</p>
    <input id="find" placeholder="যেমন: Bangladesh Bank, BPSC, 2025" style="width:100%;margin:10px 0"><div class="card"><table class="t" id="list"></table></div>`;
  const draw = () => {
    const words = $('#find').value.toLowerCase().split(/\s+/);
    $('#list').innerHTML = all.filter(([n]) => words.every(w => n.toLowerCase().includes(w)))
      .map(([n, qs]) => `<tr><td><a href="#/job/${encodeURIComponent(n)}">${esc(n)}</a></td><td>${qs.length}</td></tr>`).join('');
  };
  $('#find').oninput = draw; draw();
}
function custom() {
  const list = topics();
  app.innerHTML = `<h1>Custom Exam</h1><div class="card"><div class="row" style="margin-bottom:10px">
      <label>প্রশ্ন <input type="number" id="n" value="25" min="1" max="200"></label>
      <label>মিনিট <input type="number" id="min" value="20" min="1" max="240"></label></div>
    <div class="grid">${list.map(([t, c]) => `<label><input type="checkbox" value="${t}"> ${esc(tn(t))} <span class="mut">(${c})</span></label>`).join('')}</div>
    <p style="margin-top:12px"><button class="primary" id="go">শুরু করুন</button></p></div>`;
  $('#go').onclick = () => {
    const chosen = [...app.querySelectorAll('input[type=checkbox]:checked')].map(x => x.value);
    if (!chosen.length) return alert('অন্তত একটি topic বাছুন।');
    const n = Math.max(1, +$('#n').value || 25);
    const pool = examPool().filter(q => chosen.includes(q.topic)), hist = progress();
    const qs = shuffle(pool).sort((a, b) => (hist.has(a.id) ? 1 : 0) - (hist.has(b.id) ? 1 : 0)).slice(0, n);
    startExam({ id: 'custom', title: 'Custom: ' + chosen.map(tn).join(', '), minutes: Math.max(1, +$('#min').value || 20), questions: shuffle(qs) });
  };
}

/* ---------- wrong, favourites, search ---------- */
function wrongScreen(kind) {
  const all = pending().map(([id]) => BY_ID.get(id)), due = dueToday();
  if (kind === 'due') return practice('আজকের revision', due);
  if (kind === 'all') return practice('সব ভুল ও বাদ দেওয়া প্রশ্ন', all);
  app.innerHTML = `<h1>ভুল ও বাদ দেওয়া প্রশ্ন</h1><p class="mut">ভুল বা বাদ দেওয়া প্রশ্ন ১ দিন পর ফিরে আসে। ঠিক উত্তর দিলে ৩, ৭, ২১ দিন পর আবার, তারপর তালিকা থেকে বাদ।</p>
    <div class="grid" style="margin-top:12px">${tile('#/wrong/due', 'আজকের revision', due.length + ' টি')}${tile('#/wrong/all', 'সব মিলিয়ে', all.length + ' টি')}</div>`;
}
function search() {
  app.innerHTML = `<h1>স্মার্ট সার্চ</h1><input id="find" placeholder="যেমন: subnet mask, normalization, মুক্তিযুদ্ধ" style="width:100%;margin:10px 0"><button class="primary" id="go">খুঁজুন</button><div id="out"></div>`;
  const run = () => {
    const words = $('#find').value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    const hits = BANK.filter(q => { const t = (q.q + ' ' + q.options.join(' ')).toLowerCase(); return words.every(w => t.includes(w)); });
    practice('সার্চ: ' + words.join(' '), hits);
  };
  $('#go').onclick = run;
  $('#find').onkeydown = e => { if (e.key === 'Enter') run(); };
  $('#find').focus();
}

/* ---------- routine ---------- */
function routine() {
  const s = settings();
  if (!s.examDate) return null;
  const start = s.planStart || ymd(), total = days(start, s.examDate);
  if (total < 1) return null;
  const count = new Map();
  BANK.filter(q => q.source === 'previous' && !GENERAL.includes(q.topic) && q.topic !== 'mechanical-engineering')
      .forEach(q => count.set(q.topic, (count.get(q.topic) || 0) + 1));
  const list = [...count].sort((a, b) => b[1] - a[1]);
  const study = Math.max(1, total - Math.floor(total * 0.15));          // last days: revision and full tests
  const sum = list.reduce((a, [, n]) => a + n, 0), plan = [];
  let done = 0, i = 0;
  for (let d = 0; d < study; d++) {                                       // frequent topics get more days
    while (i < list.length - 1 && (d + 0.5) / study * sum > done + list[i][1]) done += list[i++][1];
    plan.push({ date: addDays(start, d), topic: list[i][0], general: GENERAL[d % GENERAL.length] });
  }
  for (let d = study; d < total; d++) plan.push({ date: addDays(start, d), topic: null });
  return plan;
}
function routineScreen() {
  const s = settings(), plan = routine();
  app.innerHTML = `<h1>রুটিন</h1><div class="card row"><label>পরীক্ষার তারিখ <input type="date" id="date" value="${esc(s.examDate)}"></label><button class="primary" id="make">আজ থেকে রুটিন বানান</button></div>
    ${plan ? `<div class="card"><p class="mut">প্রতিদিন: আগে revision, তারপর IT topic, তারপর একটু general, শেষে আজকের test। বেশি আসা topic বেশি দিন পায়${plan.length < 20 ? '। দিন কম, তাই কিছু topic বাদ পড়তে পারে' : ''}।</p>
      <table class="t"><tr><th>তারিখ</th><th>IT topic</th><th>General</th></tr>${plan.map(p => `<tr class="${p.date === ymd() ? 'today' : ''}"><td>${p.date}</td>
        <td>${p.topic ? `<a href="#/topic/${p.topic}">${esc(tn(p.topic))}</a>` : 'Revision + Full Model Test'}</td>
        <td>${p.general ? `<a href="#/topic/${p.general}">${esc(tn(p.general))}</a>` : ''}</td></tr>`).join('')}</table></div>`
      : '<p class="mut">পরীক্ষার তারিখ দিন (আজকের পরের কোনো দিন)।</p>'}`;
  $('#make').onclick = () => {
    const d = $('#date').value;
    if (!d || d <= ymd()) return alert('আজকের পরের একটা তারিখ দিন।');
    saveSettings({ examDate: d, planStart: ymd() }).then(routineScreen);
  };
}
async function saveSettings(change) {
  STATE.settings = Object.assign({}, STATE.settings, change);
  await post('/api/settings', STATE.settings).catch(failed);
}
function settingsScreen() {
  const s = settings();
  app.innerHTML = `<h1>সেটিংস</h1><div class="card"><p><label>সঠিক উত্তরে <input type="number" step="0.25" id="correct" value="${s.correct}"></label></p>
    <p><label>ভুল উত্তরে কাটা <input type="number" step="0.25" id="wrong" value="${s.wrong}"></label></p>
    <p><label>Target (%) <input type="number" id="cut" value="${s.cut}"></label></p>
    <p><label><input type="checkbox" id="ps" ${s.practiceSet ? 'checked' : ''}> পরীক্ষায় practice MCQ-ও আসবে (বন্ধ করলে শুধু বিগত বছরের)</label></p>
    <p style="margin-top:10px"><button class="primary" id="save">সেভ</button></p></div>`;
  $('#save').onclick = () => saveSettings({ correct: +$('#correct').value || 1, wrong: Math.abs(+$('#wrong').value || 0), cut: +$('#cut').value || 0, practiceSet: $('#ps').checked })
    .then(() => { location.hash = '#/'; });
}
function results() {
  const list = STATE.results.slice().sort((a, b) => a.submitted_at < b.submitted_at ? 1 : -1);
  const h = progress(), by = new Map();
  for (const [id, v] of h) {
    const q = BY_ID.get(id); if (!q) continue;
    const t = by.get(q.topic) || { seen: 0, wrong: 0 }; t.seen += v.seen; t.wrong += v.wrong; by.set(q.topic, t);
  }
  const weak = [...by].map(([t, v]) => [t, Math.round((1 - v.wrong / v.seen) * 100), v.seen]).sort((a, b) => a[1] - b[1]);
  app.innerHTML = `<h1>রেজাল্ট ও অগ্রগতি</h1>
    <div class="card"><h2>সব পরীক্ষা</h2><table class="t">${list.map(r => `<tr><td><a href="#/result/${encodeURIComponent(r.file)}">${esc(r.exam_title)}</a></td>
      <td>${ymd(new Date(r.submitted_at))}</td><td><b>${r.score}</b>/${r.max_score}</td></tr>`).join('') || '<tr><td class="mut">এখনো কোনো পরীক্ষা দেননি।</td></tr>'}</table></div>
    <div class="card"><h2>Topic অনুযায়ী সঠিকের হার (দুর্বলটা আগে)</h2><table class="t">${weak.map(([t, p, n]) =>
      `<tr><td><a href="#/topic/${t}">${esc(tn(t))}</a></td><td>${p}%</td><td class="mut">${n} বার</td><td><div class="meter"><i style="width:${p}%"></i></div></td></tr>`).join('') || '<tr><td class="mut">তথ্য নেই।</td></tr>'}</table></div>`;
}

/* ---------- router ---------- */
function route() {
  clearInterval(timer); bar.innerHTML = '';
  const [page = '', a, b] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  window.scrollTo(0, 0);
  if (page === 'preset' && PRESETS[a]) {
    const exam = presetExam(a);
    replaceHash('#/');
    return startExam(exam);
  }
  if (page === 'saved') {
    const e = (STATE.exams || []).find(x => x.id === a);
    replaceHash('#/');
    if (e) return startExam({ id: e.id, title: e.title, minutes: e.minutes, questions: e.ids.map(id => BY_ID.get(id)).filter(Boolean) });
  }
  const screens = {
    '': home, subjects, custom, search, results, exam: examScreen, routine: routineScreen, settings: settingsScreen,
    topic: () => topicScreen(a, b), jobs: () => jobs(), job: () => jobs(a), wrong: () => wrongScreen(a),
    favorites: () => practice('পছন্দের প্রশ্ন', STATE.bookmarks.map(id => BY_ID.get(id)).filter(Boolean)),
    result: () => resultScreen(a)
  };
  (screens[page] || home)();
}
const replaceHash = hash => window.history.replaceState(null, '', hash);

$('#theme').onclick = () => {
  const dark = document.body.classList.toggle('dark');
  try { localStorage.setItem('livemcq-dark', dark ? '1' : ''); } catch (e) { /* ignore */ }
};
try { if (localStorage.getItem('livemcq-dark')) document.body.classList.add('dark'); } catch (e) { /* ignore */ }

(async function init() {
  try {
    [BANK, STATE] = await Promise.all(['/api/bank', '/api/state'].map(u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })));
  } catch (e) {
    app.innerHTML = '<div class="card"><h2>Server চালু নেই</h2><p>EXAM ফোল্ডারের <code>start-exam.bat</code> double-click করুন।</p></div>';
    return;
  }
  BY_ID = new Map(BANK.map(q => [q.id, q]));
  window.addEventListener('hashchange', route);
  route();
})();

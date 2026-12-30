import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  RUNNING_KEY, SNAPSHOT, clickId, dialogCancel, dialogOk, dialogText, launch, newPage, noNativeDialogs, readKey, readState, reporter, short,
  shutdown, wait,
} from './harness.mjs';
import { DESKTOP, PHONE, openV4, pathOf } from './v4-kit.mjs';

/* the in-app dialog (src/state/dialog.ts ask/tell, ConfirmSheet) in place of the browser's confirm / alert, on the v4 pages:
   delete an exam on /v4/results (desktop: the row's Delete; phone: Delete in the row's ⋯ sheet), cancel a running exam on
   /v4/exam, a progress import from the settings drawer; keyboard, focus, phone bottom sheet, click ripple */

const R = reporter();
const DLG = '[data-testid="dlg"]';
const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];
const results = async page => (JSON.parse((await readState(page)) || '{}').results || []).length;
const hasDlg = page => page.$(DLG).then(Boolean);
const gone = page => page.waitForFunction(sel => !document.querySelector(sel), { timeout: 5000 }, DLG).then(() => true, () => false);
const focusedId = page => page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-testid'));

const a11y = page => page.$eval(DLG, el => {
  const ids = (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
  const name = ids.map(id => (document.getElementById(id) || {}).textContent || '').join(' ').trim();
  const desc = (document.getElementById(el.getAttribute('aria-describedby') || '') || {}).textContent || '';
  return { role: el.getAttribute('role'), modal: el.getAttribute('aria-modal'), name, desc: desc.trim() };
});

const firstDelete = async (page, phone = false) => {
  if (phone) {
    const more = await page.waitForSelector('[data-testid="mcqHist"] [data-testid="hist-more"]', { visible: true, timeout: 20000 });
    await more.evaluate(e => e.scrollIntoView({ block: 'center' }));
    await more.click();
  }
  const sel = phone ? '[data-testid="hist-menu"] [data-testid="del"]' : '[data-testid="mcqHist"] [data-testid="del"]';
  const el = await page.waitForSelector(sel, { visible: true, timeout: 20000 });
  if (phone) await page.waitForFunction(sel => new Promise(res => {
    const y = document.querySelector(sel).getBoundingClientRect().top;
    setTimeout(() => res(document.querySelector(sel).getBoundingClientRect().top === y), 120);
  }), { timeout: 5000 }, sel).catch(() => {});
  else await el.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await el.click();
};

async function deleteExam(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, 'results');
  const before = await results(p);
  await firstDelete(p);
  const text = await dialogText(p).catch(() => '');
  const info = await a11y(p);
  R.check('delete exam: in-app dialog, role=alertdialog, aria-modal', info.role === 'alertdialog' && info.modal === 'true', JSON.stringify(info));
  R.check('delete exam: accessible name is the title, description is the message', info.name === 'Delete this exam?' && /can't be undone/.test(info.desc), JSON.stringify(info));
  R.check('delete exam: title, message and buttons', /Delete this exam\?/.test(text) && /Exam History/.test(text) && /Cancel/.test(text) && /Delete/.test(text), short(text));
  await wait(120);
  R.check('delete exam (danger): first focus on Cancel', (await focusedId(p)) === 'dlg-cancel', String(await focusedId(p)));

  await p.keyboard.press('Tab');
  const t1 = await focusedId(p);
  await p.keyboard.press('Tab');
  const t2 = await focusedId(p);
  await p.keyboard.down('Shift'); await p.keyboard.press('Tab'); await p.keyboard.up('Shift');
  const t3 = await focusedId(p);
  R.check('Tab cycles between the two buttons (and Shift+Tab back)', t1 === 'dlg-ok' && t2 === 'dlg-cancel' && t3 === 'dlg-ok', `${t1},${t2},${t3}`);

  await p.keyboard.press('Escape');
  R.check('Esc closes the dialog', await gone(p));
  await wait(150);
  R.check('Esc keeps the exam', (await results(p)) === before && (await p.$$('[data-testid="mcqHist"] [data-testid="hist-row"]')).length === before, `${await results(p)}/${before}`);
  R.check('focus goes back to the Delete button', await p.evaluate(() => {
    const a = document.activeElement;
    return !!a && a.getAttribute('data-testid') === 'del';
  }), String(await focusedId(p)));

  await firstDelete(p);
  await dialogText(p);
  await p.mouse.click(5, 5);
  R.check('a click on the backdrop cancels', (await gone(p)) && (await results(p)) === before);

  await firstDelete(p);
  await dialogText(p);
  await wait(150);
  R.check('a later dialog on the same page: first focus on Cancel again (not the backdrop)', (await focusedId(p)) === 'dlg-cancel', String(await focusedId(p)));
  await p.keyboard.press('Enter');
  R.check('Enter on the focused Cancel cancels', (await gone(p)) && (await results(p)) === before, `${await results(p)}/${before}`);

  await firstDelete(p);
  await dialogOk(p);
  await wait(300);
  R.check('a second try + Delete removes the exam', (await results(p)) === before - 1
    && (await p.$$('[data-testid="mcqHist"] [data-testid="hist-row"]')).length === before - 1, `${await results(p)}/${before}`);

  await firstDelete(p);
  await dialogText(p);
  await wait(150);
  await p.keyboard.press('Tab');
  const onOk = await focusedId(p);
  await p.keyboard.press('Enter');
  await gone(p);
  await wait(300);
  R.check('Tab to Delete + Enter confirms', onOk === 'dlg-ok' && (await results(p)) === before - 2, `${onOk} ${await results(p)}/${before}`);
  R.check('results: no native dialog', noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check('results: no page errors', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
}

/* the running exam's Cancel (the routine page was removed): a danger dialog, Cancel keeps the exam, OK drops it */
async function cancelExam(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running'], ...DESKTOP });
  await openV4(p, 'exam');
  await p.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 }).catch(() => {});
  const before = await readKey(p, RUNNING_KEY);
  await clickId(p, 'cancel');
  const text = await dialogText(p).catch(() => '');
  R.check('exam: Cancel asks in the in-app dialog', /Cancel this exam\?/.test(text) && /Nothing will be saved/.test(text) && /Keep going/.test(text), short(text));
  await wait(120);
  R.check('exam cancel (danger): first focus on "Keep going"', (await focusedId(p)) === 'dlg-cancel', String(await focusedId(p)));
  await dialogCancel(p);
  await wait(200);
  R.check('exam: "Keep going" keeps the running exam', !!before && (await readKey(p, RUNNING_KEY)) === before
    && pathOf(p) === '/v4/exam' && !!(await p.$('[data-testid="cancel"]')), p.url());
  await clickId(p, 'cancel');
  await dialogOk(p);
  await p.waitForFunction(() => !location.pathname.endsWith('/exam'), { timeout: 10000 }).catch(() => {});
  R.check('exam: "Cancel exam" drops the exam and leaves /v4/exam for a v4 page', !(await readKey(p, RUNNING_KEY)) && pathOf(p) !== '/v4/exam'
    && pathOf(p).startsWith('/v4'), p.url());
  R.check('exam cancel: no native dialog, no page errors', noNativeDialogs(p) && !issues(p).length, short([...p.nativeDialogs, ...issues(p)].join(' | '), 300));
  await p.close();
}

async function progressImport(browser) {
  const dir = mkdtempSync(join(tmpdir(), 'dlg-'));
  const bad = join(dir, 'bad.json'), deletes = join(dir, 'deletes.json');
  writeFileSync(bad, 'this is not a progress file');
  const first = JSON.parse(SNAPSHOT).results[0].file;
  writeFileSync(deletes, JSON.stringify({ results: [], deleted: [first] }));

  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, '');
  await clickId(p, 'gear');
  const input = await p.waitForSelector('[data-testid="imp"]', { timeout: 10000 });
  const before = await results(p);

  await input.uploadFile(bad);
  const text = await dialogText(p).catch(() => '');
  R.check('import: a bad file is reported in the in-app dialog', /Import failed/.test(text) && /Could not read the file/.test(text), short(text));
  R.check('import: an alert has only an OK button, focused first', !(await p.$('[data-testid="dlg-cancel"]')) && (await (wait(120).then(() => focusedId(p)))) === 'dlg-ok', String(await focusedId(p)));
  await dialogOk(p);

  await input.uploadFile(deletes);
  const ask = await dialogText(p).catch(() => '');
  R.check('import: a file that deletes results asks first (in-app)', /delete 1 of your exam result/.test(ask) && !!(await p.$('[data-testid="dlg-cancel"]')), short(ask));
  await dialogCancel(p);
  await wait(300);
  R.check('import: Cancel keeps every result', (await results(p)) === before, `${await results(p)}/${before}`);
  R.check('import: no native dialog, no page errors', noNativeDialogs(p) && !issues(p).length, short([...p.nativeDialogs, ...issues(p)].join(' | '), 300));
  await p.close();
}

async function phone(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, 'results');
  await firstDelete(p, true);
  await dialogText(p);
  await p.waitForFunction(sel => Math.abs(document.querySelector(sel).getBoundingClientRect().bottom - innerHeight) <= 2, { timeout: 3000 }, DLG).catch(() => {});
  const box = await p.evaluate(sel => {
    const d = document.querySelector(sel).getBoundingClientRect();
    const b = ['dlg-ok', 'dlg-cancel'].map(id => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect());
    return { bottom: Math.round(d.bottom), width: Math.round(d.width), vw: innerWidth, vh: innerHeight, btn: b.map(r => [Math.round(r.width), Math.round(r.height)]), dw: Math.round(d.width) };
  }, DLG);
  R.check('phone: the dialog is a bottom sheet the full width', Math.abs(box.bottom - box.vh) <= 2 && box.width >= box.vw - 2, JSON.stringify(box));
  R.check('phone: full-width buttons at least 44 px high', box.btn.every(([w, h]) => h >= 44 && w >= box.dw - 48), JSON.stringify(box.btn));

  const ok = await p.$('[data-testid="dlg-ok"]');
  const r = await ok.boundingBox();
  await p.mouse.click(r.x + r.width / 3, r.y + r.height / 2);
  await wait(60);
  R.check('a click on dlg-ok shows the click ripple (.lm-press)', !!(await p.$('.lm-press')));
  await gone(p);
  R.check('phone: no native dialog, no page errors', noNativeDialogs(p) && !issues(p).length, short([...p.nativeDialogs, ...issues(p)].join(' | '), 300));
  await p.close();
}

const browser = await launch();
try {
  for (const suite of [deleteExam, cancelExam, progressImport, phone]) {
    try { await suite(browser); } catch (e) { R.check(`${suite.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('dialogs') ? 1 : 0);

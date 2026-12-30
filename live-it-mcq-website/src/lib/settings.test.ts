/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { legacy } from './legacyApp.testutil';
import {
  examMinutes, examPool, gradable, isVisible, perQSec, settingsChange, typedNumber, visibleBank, withDefaults, wMarksPerQ, wMinPerQ, writtenMinutes, wSource,
} from './settings';

const q = (id: string, extra: object = {}) => ({ id, topic: 't', sub: 's', options: ['a', 'b'], answer: 0, source: 'previous', ...extra });

test('settings defaults and the old questionSource migration match app.js', () => {
  const cases = [undefined, {}, { cut: 70 }, { removePractice: true }, { removePractice: false }, { practiceSet: true }, { practiceSet: false },
    { practiceSet: false, questionSource: 'practice' }, { perQSec: 0 }, { perQSec: '45' }];
  for (const raw of cases) {
    const STATE = { settings: raw };
    const L = legacy(['settings', 'perQSec', 'examMinutes'], { STATE });
    assert.deepEqual(withDefaults(raw as never), L.settings());
    assert.equal(perQSec(withDefaults(raw as never)), L.perQSec());
    assert.equal(examMinutes(7, withDefaults(raw as never)), L.examMinutes(7));
  }
});

test('gradable, isVisible, visibleBank, examPool match app.js', () => {
  const bank = [q('1'), q('2', { answer: null }), q('3', { options: ['x'] }), q('4', { source: 'practice' }), q('5', { conflict: true }), q('6', { answer: undefined })];
  for (const src of ['both', 'previous', 'practice']) {
    const STATE = { settings: { questionSource: src } };
    const L = legacy(['settings', 'gradable', 'isVisible', 'visibleBank', 'examPool'], { STATE, BANK: bank });
    const s = withDefaults(STATE.settings as never);
    assert.deepEqual(visibleBank(bank, s), L.visibleBank());
    assert.deepEqual(examPool(visibleBank(bank, s)), L.examPool());
    bank.forEach(x => {
      assert.equal(gradable(x as never), L.gradable(x));
      assert.equal(isVisible(x as never, s), L.isVisible(x));
    });
    assert.equal(isVisible(undefined, s), false);
  }
});

test('written settings: minutes and marks per question with defaults and limits; time = questions x minutes', () => {
  assert.equal(wMinPerQ({}), 9);
  assert.equal(wMarksPerQ({}), 10);
  assert.equal(wMinPerQ({ wMinPerQ: 12 }), 12);
  assert.equal(wMinPerQ({ wMinPerQ: 0 }), 9);
  assert.equal(wMinPerQ({ wMinPerQ: 999 }), 180);
  assert.equal(wMinPerQ({ wMinPerQ: '15' as never }), 15);
  assert.equal(wMarksPerQ({ wMarksPerQ: 500 }), 100);
  assert.equal(wMarksPerQ({ wMarksPerQ: NaN }), 10);
  assert.equal(writtenMinutes(5, {}), 45);
  assert.equal(writtenMinutes(3, { wMinPerQ: 20 }), 60);
});

test('written question source: its own setting, else the MCQ one until set, else both', () => {
  assert.equal(wSource(withDefaults({ questionSource: 'previous' })), 'previous');
  assert.equal(wSource(withDefaults({ questionSource: 'previous', wQuestionSource: 'practice' })), 'practice');
  assert.equal(wSource(withDefaults({ wQuestionSource: 'nonsense' as never })), 'both');
  assert.equal(wSource(withDefaults({})), 'both');
});

const fields = (f: object = {}) => ({ correct: '1', wrong: '0.25', cut: '50', pqs: '36', source: 'both' as const, ...f });

test('Settings Save: app.js values, defaults for empty or unreadable fields', () => {
  assert.deepEqual(settingsChange(fields()), { correct: 1, wrong: 0.25, cut: 50, perQSec: 36, questionSource: 'both' });
  assert.deepEqual(settingsChange(fields({ correct: '', wrong: 'x', cut: '', pqs: '0', source: '' })),
    { correct: 1, wrong: 0, cut: 0, perQSec: 36, questionSource: 'both' });
  assert.deepEqual(settingsChange(fields({ wrong: '-0.5', pqs: ' 45 ', wsource: '', wmin: '0', wmarks: '500' })),
    { correct: 1, wrong: 0.5, cut: 50, perQSec: 45, questionSource: 'both', wQuestionSource: 'both', wMinPerQ: 9, wMarksPerQ: 100 });
});

test('Settings Save: Bengali digits are read as numbers, not dropped to a default', () => {
  assert.equal(typedNumber('\u09ec\u09e6'), 60);
  assert.equal(typedNumber('\u09e6.\u09e8\u09eb'), 0.25);
  assert.deepEqual(settingsChange(fields({ correct: '\u09e8', wrong: '\u09e6.\u09eb', cut: '\u09ed\u09e6', pqs: '\u09ec\u09e6', wmin: '\u09e7\u09eb', wmarks: '\u09e8\u09e6' })),
    { correct: 2, wrong: 0.5, cut: 70, perQSec: 60, questionSource: 'both', wMinPerQ: 15, wMarksPerQ: 20 });
});

test('Settings Save: marks per correct answer stay positive and the target stays within 0-100 %', () => {
  assert.equal(settingsChange(fields({ correct: '-2' })).correct, 2);
  assert.equal(settingsChange(fields({ cut: '150' })).cut, 100);
  assert.equal(settingsChange(fields({ cut: '-10' })).cut, 0);
  assert.equal(settingsChange(fields({ cut: '33.5' })).cut, 33.5);
});

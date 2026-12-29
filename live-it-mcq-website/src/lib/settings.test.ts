/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { legacy } from './legacyApp.testutil';
import { examMinutes, examPool, gradable, isVisible, perQSec, visibleBank, withDefaults, wMarksPerQ, wMinPerQ, writtenMinutes, wSource } from './settings';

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

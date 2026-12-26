/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { legacy } from './legacyApp.testutil';
import { examMinutes, examPool, gradable, isVisible, perQSec, visibleBank, withDefaults } from './settings';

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

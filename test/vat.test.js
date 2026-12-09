import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT on a line rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1); // 0.5 -> 1
  assert.equal(vatOnLines([5, 5], 0.1), 2); // 0.5 + 0.5 -> 1 + 1
});

test('rounds per line before summing (not sum-then-round)', () => {
  // Each line: 4 * 0.125 = 0.5 -> 1, so total 3.
  // Summing first would give 12 * 0.125 = 1.5 -> 2.
  assert.equal(vatOnLines([4, 4, 4], 0.125), 3);
});

test('normal case', () => {
  assert.equal(vatOnLines([1000, 2500], 0.2), 700);
  assert.equal(vatOnLines([250, 15], 0.2), 53);
  assert.equal(vatOnLines([1005], 0.07), 70); // 70.35 -> 70
});

test('below-half fraction rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0); // 0.4 -> 0
});

test('negative lines round half away from zero', () => {
  assert.equal(vatOnLines([-5, -15], 0.1), -3); // -0.5 -> -1, -1.5 -> -2
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines(['100'], 0.2), TypeError);
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines(null, 0.2), TypeError);
  assert.throws(() => vatOnLines([100], '0.2'), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

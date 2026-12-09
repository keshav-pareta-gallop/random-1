import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1); // 0.5 -> 1
  assert.equal(vatOnLines([15], 0.1), 2); // 1.5 -> 2
});

test('rounds each line before summing', () => {
  // Per-line: 1 + 1 = 2. Rounding the total (1.0) would give 1.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('below half rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('plain case', () => {
  assert.equal(vatOnLines([1000, 2550], 0.2), 710);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('negative lines round half away from zero', () => {
  assert.equal(vatOnLines([-5], 0.1), -1);
  assert.equal(vatOnLines([-4], 0.1), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('x', 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
  assert.throws(() => vatOnLines([100], '0.2'), TypeError);
});

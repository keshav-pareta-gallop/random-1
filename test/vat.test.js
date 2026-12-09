import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  // 5 * 0.1 = 0.5 cents -> 1
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds each line before summing', () => {
  // Per line: 0.5 -> 1, twice = 2. Rounding the raw 1.0 total would give 1.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('normal multi-line case', () => {
  // 1000 * 0.2 = 200, 2550 * 0.2 = 510
  assert.equal(vatOnLines([1000, 2550], 0.2), 710);
});

test('below-half VAT rounds down', () => {
  // 4 * 0.1 = 0.4 -> 0
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('empty lines returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

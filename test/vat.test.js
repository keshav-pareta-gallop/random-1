import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  // 25 * 0.1 = 2.5 cents -> 3
  assert.equal(vatOnLines([25], 0.1), 3);
});

test('rounds each line before summing', () => {
  // 2.5 -> 3 per line, 3 + 3 = 6 (rounding the sum 5.0 would give 5)
  assert.equal(vatOnLines([25, 25], 0.1), 6);
});

test('whole-cent VAT is exact', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('below half rounds down', () => {
  // 24 * 0.1 = 2.4 cents -> 2
  assert.equal(vatOnLines([24], 0.1), 2);
});

test('empty list returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
});

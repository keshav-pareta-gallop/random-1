import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent case rounds up', () => {
  // 5 * 0.1 = 0.5 -> 1
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds per line before summing, not the total', () => {
  // Each line: 0.5 -> 1, sum 2. Rounding the total (5 + 5) * 0.1 = 1 would give 1.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('float-noise tie still rounds up', () => {
  // 105 * 0.1 = 10.500000000000002 in floating point; must round to 11
  assert.equal(vatOnLines([105], 0.1), 11);
});

test('below-half case rounds down', () => {
  // 4 * 0.1 = 0.4 -> 0
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('typical case at 20%', () => {
  // 1000 * 0.2 = 200, 2550 * 0.2 = 510 -> 710
  assert.equal(vatOnLines([1000, 2550], 0.2), 710);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines([100], -0.1), TypeError);
});

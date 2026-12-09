import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT on a single line rounds up', () => {
  // 25 * 0.1 = 2.5 cents -> 3
  assert.equal(vatOnLines([25], 0.1), 3);
});

test('rounds each line before summing', () => {
  // 2.5 + 2.5: per-line rounding gives 3 + 3 = 6, rounding the total would give 5
  assert.equal(vatOnLines([25, 25], 0.1), 6);
});

test('floating-point noise does not affect half-up rounding', () => {
  // 105 * 0.1 = 10.500000000000002 in floating point -> 11
  assert.equal(vatOnLines([105], 0.1), 11);
});

test('plain case with whole-cent VAT', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('rounds down below the half cent', () => {
  // 333 * 0.2 = 66.6 -> 67; 1000 * 0.2 = 200 -> 267
  assert.equal(vatOnLines([1000, 333], 0.2), 267);
  // 12 * 0.1 = 1.2 -> 1
  assert.equal(vatOnLines([12], 0.1), 1);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines('x', 0.2), TypeError);
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

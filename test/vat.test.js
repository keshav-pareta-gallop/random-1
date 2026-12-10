import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  // 5 * 0.1 = 0.5 cent -> 1
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds each line before summing', () => {
  // each line 0.5 -> 1, so total is 2 (rounding the sum 1.0 would give 1)
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('plain case sums whole-cent VAT', () => {
  // 1000 * 0.2 = 200, 2550 * 0.2 = 510
  assert.equal(vatOnLines([1000, 2550], 0.2), 710);
});

test('below half a cent rounds down', () => {
  // 4 * 0.1 = 0.4 cent -> 0
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

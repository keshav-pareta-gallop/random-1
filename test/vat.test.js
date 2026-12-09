import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent rounds up', () => {
  // 5 * 0.1 = 0.5 cents -> 1
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds per line before summing', () => {
  // Each line 0.5 -> 1, total 2. Rounding the sum (1.0) would give 1.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('float-sensitive half case rounds up', () => {
  // 250 * 0.21 = 52.5 -> 53
  assert.equal(vatOnLines([250], 0.21), 53);
});

test('below half rounds down', () => {
  // 4 * 0.1 = 0.4 -> 0
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('exact case', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines('not an array', 0.2), TypeError);
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines([100], -0.1), TypeError);
});

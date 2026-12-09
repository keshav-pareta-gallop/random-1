import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent rounds up: 10% of 5 cents (0.5) -> 1', () => {
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds per line before summing: [5, 5] at 10% -> 2, not 1', () => {
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('just below half rounds down: 10% of 4 cents (0.4) -> 0', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('float traps at 21%', () => {
  assert.equal(vatOnLines([105], 0.21), 22); // 22.05 -> 22
  assert.equal(vatOnLines([250], 0.21), 53); // 52.5 -> 53
});

test('normal multi-line case: [1000, 250] at 20% -> 250', () => {
  assert.equal(vatOnLines([1000, 250], 0.2), 250);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('throws TypeError for a non-integer line', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
});

test('throws RangeError for a negative rate', () => {
  assert.throws(() => vatOnLines([100], -0.1), RangeError);
});

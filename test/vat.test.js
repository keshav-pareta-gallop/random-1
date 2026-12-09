import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent line rounds up (2.5 -> 3)', () => {
  assert.equal(vatOnLines([25], 0.1), 3);
});

test('rounds per line, not on the total (0.5 + 0.5 -> 1 + 1 = 2)', () => {
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('normal case sums rounded lines (200 + 199.8 -> 400)', () => {
  assert.equal(vatOnLines([1000, 999], 0.2), 400);
});

test('below half rounds down (1.2 -> 1)', () => {
  assert.equal(vatOnLines([12], 0.1), 1);
});

test('float noise at half boundary still rounds up (15 * 0.1 -> 2)', () => {
  assert.equal(vatOnLines([15], 0.1), 2);
});

test('negative half rounds away from zero (-0.5 -> -1)', () => {
  assert.equal(vatOnLines([-5], 0.1), -1);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('non-integer line throws TypeError', () => {
  assert.throws(() => vatOnLines([10.5], 0.2), TypeError);
});

test('non-array lines throws TypeError', () => {
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines(100, 0.2), TypeError);
});

test('non-finite rate throws TypeError', () => {
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

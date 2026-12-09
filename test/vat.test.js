import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1);
  assert.equal(vatOnLines([1005], 0.1), 101);
});

test('rounds each line before summing', () => {
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('below-half VAT rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('exact VAT with no rounding', () => {
  assert.equal(vatOnLines([1000, 2500], 0.2), 700);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('x', 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

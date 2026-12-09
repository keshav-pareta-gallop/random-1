import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds each line before summing', () => {
  // Rounding the sum once (0.5 + 0.5 = 1.0) would give 1; per-line gives 1 + 1 = 2.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('plain case sums whole-cent VAT', () => {
  assert.equal(vatOnLines([1000, 2500], 0.2), 700);
});

test('value below one half rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('non-array lines throws TypeError', () => {
  assert.throws(() => vatOnLines(5, 0.1), TypeError);
  assert.throws(() => vatOnLines('5', 0.1), TypeError);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds each line before summing', () => {
  // Rounding the summed VAT (0.5 + 0.5 = 1.0) would give 1.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('plain case at 20%', () => {
  assert.equal(vatOnLines([1000, 250], 0.2), 250);
});

test('below the half rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('non-integer line throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.1), TypeError);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up (10.5 -> 11)', () => {
  assert.equal(vatOnLines([105], 0.1), 11);
});

test('rounds per line, then sums (differs from rounding the total)', () => {
  // Each line: 0.5 -> 1, so 1 + 1 = 2. Rounding the total (1.0) would give 1.
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('float noise does not affect rounding (150 * 0.07)', () => {
  assert.equal(vatOnLines([150], 0.07), 11);
});

test('empty lines returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('multi-line normal case', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines('x', 0.2), TypeError);
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1); // 0.5 cent -> 1
  assert.equal(vatOnLines([105], 0.1), 11); // 10.5 cents -> 11
});

test('rounds each line before summing, not the total', () => {
  // Per line: 0.5 -> 1, three times = 3. Rounding the 1.5 total would give 2.
  assert.equal(vatOnLines([5, 5, 5], 0.1), 3);
});

test('simple case with whole-cent VAT', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('below half a cent rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0); // 0.4 cent -> 0
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines(null, 0.2), TypeError);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up (25 at 10% = 2.5 -> 3)', () => {
  assert.equal(vatOnLines([25], 0.1), 3);
});

test('rounds each line before summing (25 + 25 at 10% = 6, not 5)', () => {
  assert.equal(vatOnLines([25, 25], 0.1), 6);
});

test('below-half VAT rounds down (24 at 10% = 2.4 -> 2)', () => {
  assert.equal(vatOnLines([24], 0.1), 2);
});

test('exact amounts sum without rounding (1000 + 2000 at 20% = 600)', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('empty lines array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('x', 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
  assert.throws(() => vatOnLines([100], '0.2'), TypeError);
});

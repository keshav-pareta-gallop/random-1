import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent VAT rounds up', () => {
  assert.equal(vatOnLines([15], 0.1), 2); // 1.5 -> 2
  assert.equal(vatOnLines([25], 0.1), 3); // 2.5 -> 3
});

test('half-cent with float noise still rounds up', () => {
  // 15 * 0.7 is 10.499999999999998 in floating point; true value is 10.5
  assert.equal(vatOnLines([15], 0.7), 11);
});

test('rounds each line before summing', () => {
  // per line: 1.5 -> 2, 1.5 -> 2 => 4 (rounding the 3.0 total would give 3)
  assert.equal(vatOnLines([15, 15], 0.1), 4);
  assert.equal(vatOnLines([15, 25, 105], 0.1), 16);
});

test('below half rounds down', () => {
  assert.equal(vatOnLines([14], 0.1), 1); // 1.4 -> 1
});

test('typical values', () => {
  assert.equal(vatOnLines([1000], 0.2), 200);
  assert.equal(vatOnLines([1999, 500], 0.2), 500);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([10.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines(null, 0.2), TypeError);
  assert.throws(() => vatOnLines([100], '0.2'), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

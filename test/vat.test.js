import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent case rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounds per line before summing, not on the total', () => {
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('plain case', () => {
  assert.equal(vatOnLines([1000, 2000], 0.2), 600);
});

test('float noise does not break half-up rounding', () => {
  assert.equal(vatOnLines([250], 0.21), 53);
});

test('just below half rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('x', 0.2), TypeError);
  assert.throws(() => vatOnLines([100], NaN), TypeError);
});

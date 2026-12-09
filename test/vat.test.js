import { test } from 'node:test';
import assert from 'node:assert/strict';
import { vatOnLines } from '../src/vat.js';

test('half-cent rounds up', () => {
  assert.equal(vatOnLines([5], 0.1), 1);
});

test('rounding is per line, not on the total', () => {
  assert.equal(vatOnLines([5, 5], 0.1), 2);
});

test('normal multi-line case', () => {
  assert.equal(vatOnLines([1000, 1999], 0.2), 600);
});

test('just below half rounds down', () => {
  assert.equal(vatOnLines([4], 0.1), 0);
});

test('empty array returns 0', () => {
  assert.equal(vatOnLines([], 0.2), 0);
});

test('invalid input throws TypeError', () => {
  assert.throws(() => vatOnLines([1.5], 0.2), TypeError);
  assert.throws(() => vatOnLines('100', 0.2), TypeError);
  assert.throws(() => vatOnLines(null, 0.2), TypeError);
});

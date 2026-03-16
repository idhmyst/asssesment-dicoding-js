import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('sum of two positive numbers', () => {
  assert.strictEqual(sum(1, 2), 3);
  assert.strictEqual(sum(10, 20), 30);
});

test('sum with zero', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
  assert.strictEqual(sum(0, 0), 0);
});

test('sum of decimal numbers', () => {
  assert.strictEqual(sum(1.5, 2.5), 4);
  assert.ok(Math.abs(sum(0.1, 0.2) - 0.3) < Number.EPSILON);
});

test('sum with negative numbers returns 0', () => {
  assert.strictEqual(sum(-1, 2), 0);
  assert.strictEqual(sum(1, -2), 0);
  assert.strictEqual(sum(-1, -2), 0);
  assert.strictEqual(sum(-5, 10), 0);
});

test('sum with non-number inputs returns 0', () => {
  assert.strictEqual(sum('1', 2), 0);
  assert.strictEqual(sum(1, '2'), 0);
  assert.strictEqual(sum('a', 'b'), 0);
  assert.strictEqual(sum(null, 1), 0);
  assert.strictEqual(sum(1, undefined), 0);
  assert.strictEqual(sum({}, 1), 0);
  assert.strictEqual(sum(1, []), 0);
});

test('sum with Infinity', () => {
  assert.strictEqual(sum(Infinity, 1), Infinity);
  assert.strictEqual(sum(1, Infinity), Infinity);
  assert.strictEqual(sum(-Infinity, 1), 0); // negative
  assert.strictEqual(sum(1, -Infinity), 0);
});

test('sum with NaN', () => {
  assert.ok(isNaN(sum(NaN, 1)));
  assert.ok(isNaN(sum(1, NaN)));
  assert.ok(isNaN(sum(NaN, NaN)));
});
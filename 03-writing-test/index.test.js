import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum of two positive numbers', () => {
  assert.strictEqual(sum(1, 2), 3);
});

test('sum with zero', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
});

test('sum of two negative numbers', () => {
  assert.strictEqual(sum(-1, -2), -3);
});

test('sum of positive and negative numbers', () => {
  assert.strictEqual(sum(5, -3), 2);
});

test('sum of decimal numbers', () => {
  assert.strictEqual(sum(1.5, 2.5), 4);
});
import sum from './index.js';
import { test } from 'node:test';
import assert from 'node:assert';

test(() => {
  const result = sum(1, 2);
  assert.strictEqual(result, 3); 
});

test(() => {
  const result = sum(5, 7);
  assert.strictEqual(result, 12); 
});

test(() => {
  const result = sum(-1, 2);
  assert.strictEqual(result, 0); 
});

test(() => {
  const result = sum(1, -2);
  assert.strictEqual(result, 0); 
});

test(() => {
  const result = sum('1', 2);
  assert.strictEqual(result, 0); 
});

test(() => {
  const result = sum(1, '2');
  assert.strictEqual(result, 0); 
});

test(() => {
  const result = sum(true, 2);
  assert.strictEqual(result, 0); 
});

test(() => {
  const result = sum(1, false);
  assert.strictEqual(result, 0); 
});


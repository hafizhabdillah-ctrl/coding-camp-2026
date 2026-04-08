import { sum } from './index.js';
import { test } from 'node:test';
import assert from 'node:assert';

test(() => {
  const result = sum(1, 2);
  assert.strictEqual(result, 3); 
});

test(() => {
  const result = sum(5, 10);
  assert.strictEqual(result, 15);
});

test(() => {
  const result = sum(13513, 189357);
  assert.strictEqual(result, 202870);
});
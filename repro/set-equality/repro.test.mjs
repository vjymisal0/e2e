import { test } from 'node:test';
import { expect } from 'e2e';

const received = new Set([{ sku: 'A' }, { sku: 'A' }]);
const expected = new Set([{ sku: 'A' }, { sku: 'B' }]);

test('a different insertion order still matches', () => {
  expect(new Set([{ sku: 'B' }, { sku: 'A' }])).toEqual(expected);
});

test('a missing SKU fails equality in the reverse direction', () => {
  expect(expected).not.toEqual(received);
});

test('two copies of A cannot stand in for A and B', () => {
  expect(received).not.toEqual(expected);
});

test('a Map with object keys cannot match the same entry twice', () => {
  const counts = new Map([[{ sku: 'A' }, 1], [{ sku: 'A' }, 1]]);
  expect(counts).not.toEqual(new Map([[{ sku: 'A' }, 1], [{ sku: 'B' }, 1]]));
});

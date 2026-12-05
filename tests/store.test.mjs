import test from 'node:test';
import assert from 'node:assert/strict';
import { CART_STORAGE_KEY, matchesAge, readCart } from '../src/store.ts';

test('age filters separate young pets from older pets at the three-month boundary', () => {
  assert.equal(matchesAge(2.5, 'Under 3 months'), true);
  assert.equal(matchesAge(4, 'Under 3 months'), false);
  assert.equal(matchesAge(3, 'Under 3 months'), false);
  assert.equal(matchesAge(3, '3+ months'), true);
  assert.equal(matchesAge(2, '3+ months'), false);
  assert.equal(matchesAge(12, '3+ months'), true);
  assert.equal(matchesAge(12, 'Any age'), true);
});

test('a saved bag restores quantities only for known products and valid whole counts', () => {
  const storage = { getItem(key) {
    assert.equal(key, CART_STORAGE_KEY);
    return JSON.stringify({bowl:2, lead:1, removed:3, bed:-1, toy:1.5, food:'2', brush:0});
  }};
  assert.deepEqual(readCart(storage, ['bowl','lead','bed','toy','food','brush']), {bowl:2,lead:1});
});

test('empty, malformed, and inaccessible browser storage leave a usable empty bag', () => {
  for (const saved of [null, '{broken', 'null', '[]', '5', '"bowl"']) {
    assert.deepEqual(readCart({getItem:()=>saved}, ['bowl']), {});
  }
  assert.deepEqual(readCart({getItem:()=>{throw new Error('Storage blocked')}}, ['bowl']), {});
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { getCurrentServiceCategory } from '../../src/utils/serviceHours.js';

test('opens the morning menu at 6:30 AM Chennai time', () => {
  assert.equal(getCurrentServiceCategory(new Date('2026-01-15T01:00:00.000Z')), 'morning');
});

test('closes the morning menu at 11:00 AM Chennai time', () => {
  assert.equal(getCurrentServiceCategory(new Date('2026-01-15T05:30:00.000Z')), null);
});

test('opens the afternoon menu at noon and closes it at 3:30 PM', () => {
  assert.equal(getCurrentServiceCategory(new Date('2026-01-15T06:30:00.000Z')), 'afternoon');
  assert.equal(getCurrentServiceCategory(new Date('2026-01-15T10:00:00.000Z')), null);
});

test('opens the dinner menu at 7:00 PM and closes it at 10:30 PM', () => {
  assert.equal(getCurrentServiceCategory(new Date('2026-01-15T13:30:00.000Z')), 'dinner');
  assert.equal(getCurrentServiceCategory(new Date('2026-01-15T17:00:00.000Z')), null);
});

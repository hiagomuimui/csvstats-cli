import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize, isNull, toNumber } from '../src/stats.ts';

test('counts nulls and numeric range', () => {
  const summary = summarize({
    header: ['name', 'score', 'note'],
    rows: [
      ['ana', '10', 'x'],
      ['bo', '', 'y'],
      ['cy', '7.5', ''],
    ],
  });

  assert.equal(summary.columns, 3);
  assert.equal(summary.rows, 3);
  assert.deepEqual(summary.stats[0], { name: 'name', nulls: 0, min: null, max: null, numeric: 0 });
  assert.deepEqual(summary.stats[1], { name: 'score', nulls: 1, min: 7.5, max: 10, numeric: 2 });
  assert.deepEqual(summary.stats[2], { name: 'note', nulls: 1, min: null, max: null, numeric: 0 });
});

test('treats short rows as null', () => {
  const summary = summarize({ header: ['a', 'b'], rows: [['1'], ['2', '3']] });
  assert.equal(summary.stats[1].nulls, 1);
  assert.equal(summary.stats[1].min, 3);
  assert.equal(summary.stats[1].max, 3);
});

test('recognizes listed null tokens', () => {
  for (const value of ['', 'null', 'NULL', 'n/a', 'N/A', 'na', 'NA']) {
    assert.equal(isNull(value), true);
  }
  assert.equal(isNull('0'), false);
});

test('parses finite numbers only', () => {
  assert.equal(toNumber('1e3'), 1000);
  assert.equal(toNumber(' 2.5 '), 2.5);
  assert.equal(toNumber('1,000'), null);
  assert.equal(toNumber('x'), null);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, readTable } from '../src/parse.ts';

test('parses quoted commas and escaped quotes', () => {
  const rows = parseCsv('name,note\n"Ada, A.","said ""hi"""\n');
  assert.deepEqual(rows, [
    ['name', 'note'],
    ['Ada, A.', 'said "hi"'],
  ]);
});

test('handles crlf and blank lines', () => {
  const rows = parseCsv('a,b\r\n1,2\r\n\r\n3,4\r\n');
  assert.deepEqual(rows, [
    ['a', 'b'],
    ['1', '2'],
    ['3', '4'],
  ]);
});

test('keeps newlines inside quoted fields', () => {
  const rows = parseCsv('id,note\n1,"first\nsecond"\n');
  assert.deepEqual(rows, [
    ['id', 'note'],
    ['1', 'first\nsecond'],
  ]);
});

test('rejects unterminated quotes', () => {
  assert.throws(() => parseCsv('a\n"oops'), /unterminated quoted field/);
});

test('fills blank header cells', () => {
  const table = readTable('name,,score\nana,1,10\n');
  assert.deepEqual(table.header, ['name', 'col_2', 'score']);
  assert.deepEqual(table.rows, [['ana', '1', '10']]);
});

test('rejects empty input', () => {
  assert.throws(() => readTable(''), /empty csv/);
});

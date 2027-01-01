import { expect, test } from 'vitest';
import { searchFiles } from './FindInFiles';

test('finds matches in any case, ordered by path, with line numbers', () => {
  const hits = searchFiles({ 'b.ts': 'x\n  Hello', 'a.ts': 'hello' }, 'HELLO');
  expect(hits).toEqual([
    { path: 'a.ts', line: 1, text: 'hello' },
    { path: 'b.ts', line: 2, text: 'Hello' },
  ]);
});

test('returns at most 200 matches', () => {
  expect(searchFiles({ 'a.ts': 'x\n'.repeat(150), 'b.ts': 'x\n'.repeat(150) }, 'x')).toHaveLength(200);
});

test('an empty query has no matches', () => expect(searchFiles({ 'a.ts': 'x' }, '')).toEqual([]));

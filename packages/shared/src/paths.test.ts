import { describe, expect, test } from 'vitest';
import { isIgnoredPath, isLockfile, isProbablyBinary, normalizePath } from './paths';

describe('normalizePath', () => {
  test.each([
    ['src/a.ts', 'src/a.ts'],
    ['./src//a.ts', 'src/a.ts'],
    ['src\\a.ts', 'src/a.ts'],
    ['src/./a.ts', 'src/a.ts'],
    ['src/a/', 'src/a'],
    ['../x', null],
    ['src/../../x', null],
    ['/etc/passwd', null],
    ['', null],
    ['.', null],
    ['./', null],
    ['a\0b', null],
  ])('normalizePath(%j) -> %j', (input, out) => expect(normalizePath(input)).toBe(out));
});

test('ignored dirs', () => {
  expect(isIgnoredPath('node_modules/x/index.js')).toBe(true);
  expect(isIgnoredPath('packages/a/dist/x.js')).toBe(true);
  expect(isIgnoredPath('src/distance.ts')).toBe(false);
});

test('lockfiles', () => {
  expect(isLockfile('a/pnpm-lock.yaml')).toBe(true);
  expect(isLockfile('package.json')).toBe(false);
});

test('isProbablyBinary', () => {
  expect(isProbablyBinary(new TextEncoder().encode('a\r\nb'))).toBe(false);
  expect(isProbablyBinary(new Uint8Array([0x61, 0x00]))).toBe(true);
  expect(isProbablyBinary(new Uint8Array([0xff, 0xfe, 0x41]))).toBe(true);
});

test('ignores Turborepo output', () => expect(isIgnoredPath('apps/a/.turbo/x.log')).toBe(true));

test('ignores Nuxt output', () => expect(isIgnoredPath('.nuxt/app.js')).toBe(true));

test('ignores SvelteKit output', () => expect(isIgnoredPath('.svelte-kit/generated/root.js')).toBe(true));

test('ignores Parcel output', () => expect(isIgnoredPath('.parcel-cache/data.mdb')).toBe(true));

test.each(['bun.lock', 'npm-shrinkwrap.json', 'yarn.lock'])('%s is a lockfile', (name) => expect(isLockfile(name)).toBe(true));

test('an empty file is not binary', () => expect(isProbablyBinary(new Uint8Array())).toBe(false));

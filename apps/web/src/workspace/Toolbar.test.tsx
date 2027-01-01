import { describe, expect, test } from 'vitest';
import { languageLabel } from './Toolbar';

describe('languageLabel', () => {
  test.each([
    ['src/App.tsx', 'TypeScript React'],
    ['README.MD', 'Markdown'],
    ['LICENSE', 'Plain Text'],
    [null, 'Plain Text'],
  ])('%s is %s', (path, label) => expect(languageLabel(path)).toBe(label));
});

test('labels vite.config.mts', () => expect(languageLabel('vite.config.mts')).toBe('TypeScript'));

test('labels theme.less', () => expect(languageLabel('theme.less')).toBe('Less'));

test('labels 001_init.sql', () => expect(languageLabel('001_init.sql')).toBe('SQL'));

test('labels fly.toml', () => expect(languageLabel('fly.toml')).toBe('TOML'));

test('labels logo.svg', () => expect(languageLabel('logo.svg')).toBe('SVG'));

import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { EditorTabs } from './EditorTabs';

test('tabs show the file name and reveal the full path', () => {
  render(<EditorTabs tabs={['src/a/index.ts']} active="src/a/index.ts" onSelect={() => {}} onClose={() => {}} />);
  expect(screen.getByRole('tab', { name: 'index.ts' }).title).toBe('src/a/index.ts');
});

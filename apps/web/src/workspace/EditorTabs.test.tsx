import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { EditorTabs } from './EditorTabs';

test('tabs show the file name and reveal the full path', () => {
  render(<EditorTabs tabs={['src/a/index.ts']} active="src/a/index.ts" onSelect={() => {}} onClose={() => {}} />);
  expect(screen.getByRole('tab', { name: 'index.ts' }).title).toBe('src/a/index.ts');
});

test('a middle click closes the tab', () => {
  const onClose = vi.fn();
  render(<EditorTabs tabs={['a.ts']} active="a.ts" onSelect={() => {}} onClose={onClose} />);
  fireEvent(screen.getByRole('tab'), new MouseEvent('auxclick', { bubbles: true, button: 1 }));
  expect(onClose).toHaveBeenCalledWith('a.ts');
});

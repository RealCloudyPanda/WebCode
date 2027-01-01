import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { Dialog } from './Dialog';

test('Escape closes the dialog', () => {
  const onClose = vi.fn();
  render(<Dialog title="Share" onClose={onClose}>body</Dialog>);
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(onClose).toHaveBeenCalledOnce();
});

test('pressing inside the dialog keeps it open', () => {
  const onClose = vi.fn();
  render(<Dialog title="Share" onClose={onClose}>body</Dialog>);
  const dialog = screen.getByRole('dialog', { name: 'Share' });
  fireEvent.mouseDown(dialog);
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.mouseDown(dialog.parentElement!);
  expect(onClose).toHaveBeenCalledOnce();
});

test('focus returns to the button that opened the dialog', () => {
  const button = document.createElement('button');
  document.body.append(button);
  button.focus();
  const { unmount } = render(<Dialog title="Share" onClose={() => {}}><input autoFocus /></Dialog>);
  expect(document.activeElement).not.toBe(button);
  unmount();
  expect(document.activeElement).toBe(button);
  button.remove();
});

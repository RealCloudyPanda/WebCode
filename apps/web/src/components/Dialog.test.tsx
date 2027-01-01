import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { Dialog } from './Dialog';

test('Escape closes the dialog', () => {
  const onClose = vi.fn();
  render(<Dialog title="Share" onClose={onClose}>body</Dialog>);
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(onClose).toHaveBeenCalledOnce();
});

import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Avatar } from './Avatar';

test('shows a whole emoji as the initial', () => {
  render(<Avatar name="🐼 Panda" />);
  expect(screen.getByTitle('🐼 Panda').textContent).toBe('🐼');
});

test('a failed image does not stick to the next user', () => {
  const { rerender } = render(<Avatar userId="u1" name="Ann" />);
  fireEvent.error(screen.getByRole('img'));
  expect(screen.queryByRole('img')).toBeNull();
  rerender(<Avatar userId="u2" name="Ben" />);
  expect(screen.getByRole('img').getAttribute('src')).toBe('/api/avatar/u2');
});

test('shows a question mark for a blank name', () => {
  render(<Avatar name="  " />);
  expect(screen.getByText('?')).toBeTruthy();
});

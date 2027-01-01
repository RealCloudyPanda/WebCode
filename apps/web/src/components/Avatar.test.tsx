import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Avatar } from './Avatar';

test('shows a whole emoji as the initial', () => {
  render(<Avatar name="🐼 Panda" />);
  expect(screen.getByTitle('🐼 Panda').textContent).toBe('🐼');
});

import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, test } from 'vitest';
import type { ProjectSummary } from '@webcode/shared';
import { ProjectCard } from './ProjectCard';

const project: ProjectSummary = {
  id: 'p1', title: 'Demo', isOwner: true, ownerLogin: 'ann', starred: true,
  lastOpenedAt: new Date().toISOString(), previewText: '', liveCount: 0,
};
const show = (over: Partial<ProjectSummary> = {}) =>
  render(<MemoryRouter><ProjectCard project={{ ...project, ...over }} onRename={() => {}} onRemove={() => {}} /></MemoryRouter>);

test('the menu button reports whether the menu is open', () => {
  show();
  const more = screen.getByRole('button', { name: 'More actions' });
  expect(more.getAttribute('aria-expanded')).toBe('false');
  fireEvent.click(more);
  expect(more.getAttribute('aria-expanded')).toBe('true');
});

test('Escape closes the menu', () => {
  show();
  fireEvent.click(screen.getByRole('button', { name: 'More actions' }));
  expect(screen.getByRole('menu')).toBeTruthy();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('menu')).toBeNull();
});

test('a starred project is announced', () => {
  show();
  expect(screen.getByRole('img', { name: 'Starred' })).toBeTruthy();
});

test('shows the live count while people are connected', () => {
  show({ liveCount: 2 });
  expect(screen.getByText('2 here now')).toBeTruthy();
});

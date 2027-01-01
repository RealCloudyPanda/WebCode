import { act, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { ToastProvider, useToast } from './Toast';

afterEach(() => vi.useRealTimers());

let toast: (message: string) => void;
function Grab() {
  toast = useToast();
  return null;
}

test('showing the same message again keeps it visible for the full time', () => {
  vi.useFakeTimers();
  render(<ToastProvider><Grab /></ToastProvider>);
  act(() => toast('Saved'));
  act(() => { vi.advanceTimersByTime(5000); });
  act(() => toast('Saved'));
  act(() => { vi.advanceTimersByTime(5000); });
  expect(screen.queryByText('Saved')).not.toBeNull();
  act(() => { vi.advanceTimersByTime(1000); });
  expect(screen.queryByText('Saved')).toBeNull();
});

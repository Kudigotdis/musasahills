import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ErrorBoundary from '../components/shared/ErrorBoundary';

const BrokenComponent = () => { throw new Error('test error'); };

describe('ErrorBoundary', () => {
  it('renders children when no error', () => {
    render(<ErrorBoundary><p>All good</p></ErrorBoundary>);
    expect(screen.getByText('All good')).toBeInTheDocument();
  });

  it('catches error and shows fallback', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<ErrorBoundary><BrokenComponent /></ErrorBoundary>);
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    spy.mockRestore();
  });

  it('shows custom fallback message', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<ErrorBoundary fallback="Custom error"><BrokenComponent /></ErrorBoundary>);
    expect(screen.getByText('Custom error')).toBeInTheDocument();
    spy.mockRestore();
  });

  it('reload button triggers location.reload', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const reload = vi.fn();
    Object.defineProperty(window, 'location', { value: { reload }, writable: true });
    render(<ErrorBoundary><BrokenComponent /></ErrorBoundary>);
    fireEvent.click(screen.getByText('Reload'));
    expect(reload).toHaveBeenCalled();
    spy.mockRestore();
  });
});

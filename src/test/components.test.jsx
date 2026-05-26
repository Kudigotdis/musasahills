import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Button from '../components/shared/Button';
import Modal from '../components/shared/Modal';
import BatchActions from '../components/shared/BatchActions';
import StatusDot from '../components/shared/StatusDot';

describe('Modal', () => {
  it('renders when isOpen is true', () => {
    render(<Modal isOpen={true} onClose={() => {}}><p>Modal content</p></Modal>);
    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('does not render when isOpen is false', () => {
    render(<Modal isOpen={false} onClose={() => {}}><p>Modal content</p></Modal>);
    expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
  });
});

describe('BatchActions', () => {
  const items = [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }];

  it('renders Select button initially', () => {
    render(<BatchActions items={items} onAction={() => {}} />);
    expect(screen.getByText('Select')).toBeInTheDocument();
  });

  it('shows batch bar after clicking Select', () => {
    render(<BatchActions items={items} onAction={() => {}} />);
    fireEvent.click(screen.getByText('Select'));
    expect(screen.getByText('Select all')).toBeInTheDocument();
  });
});

describe('StatusDot variants', () => {
  it('renders ok status', () => {
    const { container } = render(<StatusDot status="ok" />);
    expect(container.querySelector('.dot-green')).toBeInTheDocument();
  });

  it('renders syncing status', () => {
    const { container } = render(<StatusDot status="syncing" />);
    expect(container.querySelector('.dot-amber')).toBeInTheDocument();
  });

  it('renders error status', () => {
    const { container } = render(<StatusDot status="error" />);
    expect(container.querySelector('.dot-red')).toBeInTheDocument();
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { mockDb } from '../lib/mockDb';

beforeEach(() => {
  mockDb.seed();
  localStorage.clear();
});

function withWrapper(Component) {
  return <div>{Component}</div>;
}

describe('AccountingExport', () => {
  it('renders export buttons and summary', async () => {
    const mod = await import('../components/finance/AccountingExport');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText(/Export Bookings/)).toBeInTheDocument();
    expect(screen.getByText(/Export Charges/)).toBeInTheDocument();
    expect(screen.getByText(/QuickBooks/)).toBeInTheDocument();
    expect(screen.getByText(/Total revenue/)).toBeInTheDocument();
  });
});

describe('LocalRecsGuestView', () => {
  it('renders recommendations with filter buttons', async () => {
    const mod = await import('../components/communications/LocalRecsGuestView');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText(/Explore Nearby/)).toBeInTheDocument();
    expect(screen.getByText(/All/)).toBeInTheDocument();
    expect(screen.getAllByText(/restaurant/).length).toBeGreaterThanOrEqual(1);
  });
});

describe('BulkWhatsApp', () => {
  it('renders guest list with checkboxes and send button disabled', async () => {
    const mod = await import('../components/communications/BulkWhatsApp');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText(/Bulk WhatsApp/)).toBeInTheDocument();
    expect(screen.getByText(/Open WhatsApp/)).toBeDisabled();
    expect(screen.getByPlaceholderText(/Dear/)).toBeInTheDocument();
  });

  it('enables send after selecting guest and typing message', async () => {
    const mod = await import('../components/communications/BulkWhatsApp');
    const C = mod.default;
    render(<C />);
    const cb = screen.getAllByRole('checkbox')[0];
    fireEvent.click(cb);
    const textarea = screen.getByPlaceholderText(/Dear/);
    fireEvent.change(textarea, { target: { value: 'Hello' } });
    expect(screen.getByText(/Open WhatsApp/)).not.toBeDisabled();
  });
});

describe('NoticeBoard', () => {
  it('posts a notice and shows it', async () => {
    const mod = await import('../components/staff/NoticeBoard');
    const C = mod.default;
    render(<C />);
    const titleInput = screen.getByPlaceholderText(/Notice title/);
    const bodyInput = screen.getByPlaceholderText(/Notice body/);
    fireEvent.change(titleInput, { target: { value: 'Test notice' } });
    fireEvent.change(bodyInput, { target: { value: 'Body text' } });
    fireEvent.click(screen.getByText('Post'));
    expect(screen.getByText('Test notice')).toBeInTheDocument();
    expect(screen.getByText('Body text')).toBeInTheDocument();
  });

  it('shows empty state', async () => {
    const mod = await import('../components/staff/NoticeBoard');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText(/No notices yet/)).toBeInTheDocument();
  });
});

describe('PaymentPlanManager', () => {
  it('shows empty state', async () => {
    const mod = await import('../components/finance/PaymentPlanManager');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText(/No payment plans yet/)).toBeInTheDocument();
  });

  it('shows create plan form after clicking new', async () => {
    const mod = await import('../components/finance/PaymentPlanManager');
    const C = mod.default;
    render(<C />);
    fireEvent.click(screen.getByText(/New Payment Plan/));
    expect(screen.getByText('Create')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });
});

describe('LoyaltyProgram', () => {
  it('renders guest list with tier info', async () => {
    const mod = await import('../components/finance/LoyaltyProgram');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText('Loyalty Program')).toBeInTheDocument();
    expect(screen.getByText(/Tendai Mukanya/)).toBeInTheDocument();
    expect(screen.getByText(/chipo@example.com/)).toBeInTheDocument();
  });
});

describe('PolicyEngineEditor', () => {
  it('renders deposit slider and rule form', async () => {
    const mod = await import('../components/settings/PolicyEngineEditor');
    const C = mod.default;
    render(<C />);
    expect(screen.getByText(/Default deposit required/)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Label/)).toBeInTheDocument();
    expect(screen.getByText('Add')).toBeInTheDocument();
  });

  it('adds a cancellation rule', async () => {
    const mod = await import('../components/settings/PolicyEngineEditor');
    const C = mod.default;
    render(<C />);
    fireEvent.change(screen.getByPlaceholderText(/Label/), { target: { value: 'Early bird' } });
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByText(/Early bird/)).toBeInTheDocument();
  });
});

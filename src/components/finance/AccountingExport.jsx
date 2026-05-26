import { useMemo } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function AccountingExport() {
  const bookings = useMemo(() => mockDb.findAll('bookings'), []);
  const tabCharges = useMemo(() => mockDb.findAll('tab_charges'), []);
  const guests = useMemo(() => mockDb.findAll('guests'), []);

  function exportBookingsCSV() {
    const rows = [['BookingID', 'Guest', 'CheckIn', 'CheckOut', 'Status', 'Total', 'Deposit', 'Balance']];
    bookings.forEach(b => {
      const guest = guests.find(g => g.id === b.guestId);
      rows.push([b.id, guest?.fullName || '', b.checkIn, b.checkOut, b.status, b.totalAmount, b.depositPaid, b.totalAmount - b.depositPaid]);
    });
    downloadCSV(rows, 'musasa-bookings-export');
  }

  function exportChargesCSV() {
    const rows = [['ChargeID', 'BookingID', 'Category', 'Description', 'Amount', 'Date']];
    tabCharges.forEach(c => {
      rows.push([c.id, c.bookingId, c.category, c.description, c.amount, c.createdAt]);
    });
    downloadCSV(rows, 'musasa-charges-export');
  }

  function exportQuickBooks() {
    const rows = [
      ['Date', 'Customer', 'Item', 'Qty', 'Rate', 'Amount', 'Memo']
    ];
    bookings.filter(b => b.status === 'checked_in' || b.status === 'checked_out').forEach(b => {
      const guest = guests.find(g => g.id === b.guestId);
      rows.push([b.checkIn, guest?.fullName || '', 'Lodging', b.checkOut ? (new Date(b.checkOut) - new Date(b.checkIn)) / 86400000 : 1, b.nightlyRate, b.totalAmount, `Booking ${b.id}`]);
    });
    tabCharges.forEach(c => {
      const booking = bookings.find(b => b.id === c.bookingId);
      const guest = booking ? guests.find(g => g.id === booking.guestId) : null;
      rows.push([c.createdAt, guest?.fullName || '', c.category, 1, c.amount, c.amount, c.description]);
    });
    downloadCSV(rows, 'musasa-quickbooks-import');
  }

  function downloadCSV(rows, filename) {
    const csv = rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="screen">
      <h2>Accounting Export</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 16 }}>Export financial data for your accounting software.</p>

      <Button variant="primary" onClick={exportBookingsCSV} style={{ width: '100%', marginBottom: 8 }}>
        📄 Export Bookings (CSV)
      </Button>
      <Button variant="primary" onClick={exportChargesCSV} style={{ width: '100%', marginBottom: 8 }}>
        📄 Export Charges (CSV)
      </Button>
      <Button variant="secondary" onClick={exportQuickBooks} style={{ width: '100%' }}>
        📤 QuickBooks Import Format
      </Button>

      <div style={{ marginTop: 16, padding: 12, background: 'var(--mh-light)', borderRadius: 8, fontSize: '.78rem', color: '#5a6c5f' }}>
        <strong>Summary</strong>
        <div style={{ marginTop: 4 }}>Bookings: {bookings.length} · Total revenue: ${bookings.reduce((a, b) => a + (b.totalAmount || 0), 0)}</div>
        <div>Charges: {tabCharges.length} · Total: ${tabCharges.reduce((a, c) => a + (c.amount || 0), 0)}</div>
        <div>Deposits collected: ${bookings.reduce((a, b) => a + (b.depositPaid || 0), 0)}</div>
      </div>
    </section>
  );
}

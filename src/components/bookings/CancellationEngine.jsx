import { useState } from 'react';
import { useBookings } from '../../hooks/useBookings';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import { differenceInDays, parseISO } from 'date-fns';
import { CANCELLATION_FEE_PERCENT } from '../../lib/constants';

export default function CancellationEngine() {
  const bookings = useBookings();
  const [selectedId, setSelectedId] = useState('');

  const selected = bookings.find(b => b.id === selectedId);

  function calculateRefund(booking) {
    if (!booking) return { forfeit: 0, refund: 0, label: '' };
    const daysUntil = differenceInDays(parseISO(booking.checkIn), new Date());
    if (daysUntil > 60) return { forfeit: 25, refund: booking.totalAmount - 25, label: 'Full refund minus $25 fee' };
    if (daysUntil >= 30) return { forfeit: booking.depositPaid, refund: 0, label: 'Forfeit deposit (50%)' };
    if (daysUntil >= 14) return { forfeit: Math.round(booking.totalAmount * 0.75), refund: 0, label: 'Forfeit 75%' };
    return { forfeit: booking.totalAmount, refund: 0, label: 'Forfeit 100%' };
  }

  const result = calculateRefund(selected);

  function confirmCancellation() {
    mockDb.update('bookings', selectedId, { status: 'cancelled' });
    if (selected?.roomId) {
      mockDb.update('rooms', selected.roomId, { status: 'clean' });
    }
    mockDb.insert('audit_trail', {
      staffId: 's1', action: 'booking.cancelled', entity: 'booking', entityId: selectedId,
      metadata: { forfeit: result.forfeit, refund: result.refund },
      createdAt: new Date().toISOString()
    });
    setSelectedId('');
  }

  return (
    <section className="screen">
      <h2>Cancellation Engine</h2>

      <div className="input-group">
        <label className="input-label">Select Booking</label>
        <select className="input-field" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
          <option value="">Select booking</option>
          {bookings.filter(b => b.status !== 'cancelled').map(b => (
            <option key={b.id} value={b.id}>{b.guest?.fullName} — {b.checkIn} (${b.totalAmount})</option>
          ))}
        </select>
      </div>

      {selected && (
        <div style={{ marginTop: 12 }}>
          <div style={{ background: 'var(--mh-light)', borderRadius: 10, padding: 12 }}>
            <p><strong>{selected.guest?.fullName}</strong></p>
            <p style={{ fontSize: '.78rem', color: '#5a6c5f' }}>Room: {selected.room?.name} · {selected.checkIn} → {selected.checkOut}</p>
            <p style={{ fontSize: '.78rem', color: '#5a6c5f' }}>Total: ${selected.totalAmount} · Deposit: ${selected.depositPaid}</p>
          </div>

          <div style={{ marginTop: 12, padding: 12, border: '1px solid var(--mh-border)', borderRadius: 10 }}>
            <p style={{ fontSize: '.82rem', fontWeight: 600 }}>Policy: {result.label}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span>Forfeit amount:</span><span style={{ color: '#8d2727', fontWeight: 700 }}>${result.forfeit}</span>
            </div>
            {result.refund > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Refund:</span><span style={{ color: '#1f5b39', fontWeight: 700 }}>${result.refund}</span>
              </div>
            )}
          </div>

          <Button variant="danger" style={{ width: '100%', marginTop: 12 }} onClick={confirmCancellation}>
            Confirm Cancellation
          </Button>
        </div>
      )}
    </section>
  );
}

import { useState, useReducer } from 'react';
import { useBookingsByStatus, usePendingDeposits } from '../../hooks/useBookings';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function OnlineQueue() {
  const [tab, setTab] = useState('pending');
  const [key, refresh] = useReducer(x => x + 1, 0);
  const pending = usePendingDeposits();
  const confirmed = useBookingsByStatus('confirmed');

  const items = tab === 'pending' ? pending : confirmed;

  function forceOverride(id) {
    mockDb.update('bookings', id, { status: 'confirmed', depositPaidAt: new Date().toISOString() });
    const b = mockDb.findById('bookings', id);
    if (b && b.depositPaid === 0) mockDb.update('bookings', id, { depositPaid: Math.round(b.totalAmount * 0.5) });
    refresh();
  }

  function purge(id) {
    mockDb.delete('bookings', id);
    refresh();
  }

  return (
    <section className="screen" key={key}>
      <h2>Online Bookings Queue</h2>
      <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
        {['pending', 'confirmed'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{
              flex: 1, padding: '6px 0', border: '1px solid var(--mh-border)', borderRadius: 8,
              background: tab === t ? 'rgba(182,150,77,.16)' : '#fff', fontWeight: tab === t ? 700 : 400,
              cursor: 'pointer', fontSize: '.78rem', color: 'var(--mh-green)'
            }}>
            {t === 'pending' ? `Pending Deposit (${pending.length})` : `Confirmed (${confirmed.length})`}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p style={{ textAlign: 'center', padding: 20, color: '#5a6c5f' }}>No {tab} bookings.</p>
      ) : (
        items.map(b => (
          <div key={b.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '.82rem' }}>{b.guest?.fullName || 'Unknown'}</strong>
                <p style={{ fontSize: '.72rem', color: '#5a6c5f', margin: '2px 0 0' }}>
                  {b.room?.name || 'No room'} · {b.checkIn} → {b.checkOut}
                </p>
                <p style={{ fontSize: '.72rem', color: '#5a6c5f', margin: 0 }}>
                  Total: ${b.totalAmount} · Deposit: ${b.depositPaid}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {tab === 'pending' && (
                  <>
                    <Button size="sm" variant="primary" onClick={() => forceOverride(b.id)}>Force Override</Button>
                    <Button size="sm" variant="danger" onClick={() => purge(b.id)}>Purge</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </section>
  );
}

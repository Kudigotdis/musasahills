import { useState, useReducer } from 'react';
import { useBookings } from '../../hooks/useBookings';
import { mockDb } from '../../lib/mockDb';
import Modal from '../shared/Modal';
import Button from '../shared/Button';

export default function NoShowProcessor({ isOpen, onClose }) {
  const [key, refreshKey] = useReducer(x => x + 1, 0);
  const bookings = useBookings();
  const today = new Date().toISOString().slice(0, 10);
  const candidates = bookings.filter(b => b.status === 'confirmed' && b.checkIn < today);

  function markNoShow(b) {
    mockDb.update('bookings', b.id, { status: 'no_show' });
    if (b.roomId) mockDb.update('rooms', b.roomId, { status: 'dirty' });
    mockDb.insert('audit_trail', {
      staffId: 's1',
      action: 'booking.no_show',
      entity: 'booking',
      entityId: b.id,
      metadata: { depositRetained: b.depositPaid },
      createdAt: new Date().toISOString()
    });
    refreshKey();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="No-Show Processor" key={key}>
      {candidates.length === 0 ? (
        <p>No candidates for no-show processing.</p>
      ) : (
        candidates.map(b => (
          <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <div>
              <strong>{b.guest?.fullName || 'Unknown'}</strong>
              <p style={{ fontSize: '.75rem', color: '#5a6c5f', margin: '2px 0 0' }}>
                {b.checkIn} · ${b.depositPaid.toFixed(2)} deposit
              </p>
            </div>
            <Button size="sm" variant="danger" onClick={() => markNoShow(b)}>
              Mark No-Show
            </Button>
          </div>
        ))
      )}
    </Modal>
  );
}

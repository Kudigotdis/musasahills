import { useState } from 'react';
import { useRooms } from '../../hooks/useRooms';
import { mockDb } from '../../lib/mockDb';
import Modal from '../shared/Modal';
import Button from '../shared/Button';

export default function RoomMoveModal({ isOpen, onClose, currentRoom, booking }) {
  const rooms = useRooms();
  const available = rooms.filter(r => r.status === 'clean' && r.id !== currentRoom?.id);
  const [targetId, setTargetId] = useState('');

  const target = rooms.find(r => r.id === Number(targetId));
  const diff = target ? target.baseRate - (currentRoom?.baseRate || 0) : 0;

  function confirmMove() {
    if (!booking || !target) return;
    mockDb.update('bookings', booking.id, { roomId: target.id });
    mockDb.update('rooms', currentRoom.id, { status: 'dirty' });
    mockDb.update('rooms', target.id, { status: 'occupied' });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Move: ${currentRoom?.name}`}>
      {available.length === 0 ? (
        <p>No available rooms to move to.</p>
      ) : (
        <div>
          <div className="input-group">
            <label className="input-label">Target Room</label>
            <select className="input-field" value={targetId} onChange={e => setTargetId(e.target.value)}>
              <option value="">Select room</option>
              {available.map(r => <option key={r.id} value={r.id}>{r.name} — ${r.baseRate}/night</option>)}
            </select>
          </div>

          {target && (
            <div style={{ marginTop: 12, padding: 10, background: 'var(--mh-light)', borderRadius: 8 }}>
              <p>Current rate: <strong>${currentRoom?.baseRate}/night</strong></p>
              <p>New rate: <strong>${target.baseRate}/night</strong></p>
              <p>Difference: <strong style={{ color: diff >= 0 ? '#1f5b39' : '#8d2727' }}>{diff >= 0 ? '+' : ''}${diff}/night</strong></p>
            </div>
          )}

          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button variant="primary" onClick={confirmMove} disabled={!targetId}>Confirm Move</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

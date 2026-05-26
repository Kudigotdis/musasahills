import { useState } from 'react';
import { useRooms } from '../../hooks/useRooms';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import BottomDrawer from '../shared/BottomDrawer';

export default function MaintenanceLogger({ isOpen, onClose }) {
  const rooms = useRooms();
  const [roomId, setRoomId] = useState('');
  const [severity, setSeverity] = useState('low');
  const [description, setDescription] = useState('');

  function submit(e) {
    e.preventDefault();
    mockDb.insert('maintenance_tickets', {
      roomId: Number(roomId),
      description,
      severity,
      status: 'open',
      photoUrls: [],
      assignedTo: null,
      loggedBy: 's1',
      createdAt: new Date().toISOString().slice(0, 10)
    });
    setRoomId('');
    setDescription('');
    onClose();
  }

  return (
    <BottomDrawer isOpen={isOpen} onClose={onClose} title="Log Maintenance Ticket">
      <form onSubmit={submit}>
        <div className="input-group">
          <label className="input-label">Room</label>
          <select
            className="input-field"
            value={roomId}
            onChange={e => setRoomId(e.target.value)}
            required
          >
            <option value="">Select room</option>
            {rooms.map(r => <option key={r.id} value={r.id}>{r.name} — {r.status}</option>)}
          </select>
        </div>

        <div className="input-group">
          <label className="input-label">Severity</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {['low', 'critical'].map(s => (
              <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', fontSize: '.82rem' }}>
                <input type="radio" name="severity" value={s} checked={severity === s} onChange={() => setSeverity(s)} />
                {s === 'low' ? '🟢 Low' : '🔴 Critical'}
              </label>
            ))}
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Description</label>
          <textarea
            className="input-field"
            rows={3}
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Describe the issue..."
            required
          />
        </div>

        <Button variant="primary" type="submit" style={{ width: '100%' }}>Submit Ticket</Button>
      </form>
    </BottomDrawer>
  );
}

import { useState } from 'react';
import { useRooms } from '../../hooks/useRooms';
import RoomStatusBadge from '../shared/RoomStatusBadge';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import GuestTabLedger from './GuestTabLedger';

export default function RoomList() {
  const rooms = useRooms();
  const [tabRoomId, setTabRoomId] = useState(null);

  const sorted = [...rooms].sort((a, b) => {
    const order = { maintenance: 0, dirty: 1, occupied: 2, clean: 3 };
    return (order[a.status] || 99) - (order[b.status] || 99);
  });

  const tabRoom = rooms.find(r => r.id === tabRoomId);

  return (
    <section className="screen">
      <h2>Rooms</h2>
      <div className="room-grid">
        {sorted.map(room => (
          <div key={room.id} className={`room-card room-${room.status}`}>
            <div className="room-card-header">
              <strong>{room.name}</strong>
              <RoomStatusBadge status={room.status} />
            </div>
            <div className="room-card-body">
              <span>${room.baseRate}/night</span>
              <span>{room.type}</span>
            </div>
            <div className="room-card-actions">
              <Button size="sm" variant="ghost" onClick={() => setTabRoomId(room.id)}>Guest Tab</Button>
              <Button size="sm" variant="secondary">Checkout</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!tabRoom} onClose={() => setTabRoomId(null)} title={`Room ${tabRoom?.name} — Guest Tab`}>
        {tabRoom && <GuestTabLedger roomId={tabRoom.id} />}
      </Modal>
    </section>
  );
}

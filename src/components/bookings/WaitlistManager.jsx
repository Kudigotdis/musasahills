import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import AlertBox from '../shared/AlertBox';

export default function WaitlistManager() {
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem('musasa-waitlist');
    return saved ? JSON.parse(saved) : [
      { id: 'wl1', guestName: 'Farai Moyo', phone: '+263775555111', roomType: 'Luxury Double', checkIn: '2026-06-10', checkOut: '2026-06-14', notes: 'Prefers top floor', createdAt: new Date().toISOString() },
      { id: 'wl2', guestName: 'Nomsa Ndlovu', phone: '+263775555222', roomType: 'Luxury Double', checkIn: '2026-06-15', checkOut: '2026-06-18', notes: 'Anniversary trip', createdAt: new Date().toISOString() }
    ];
  });
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ guestName: '', phone: '', roomType: 'Luxury Double', checkIn: '', checkOut: '', notes: '' });

  function save(list) {
    setList(list);
    localStorage.setItem('musasa-waitlist', JSON.stringify(list));
    forceUpdate();
  }

  function addEntry() {
    if (!form.guestName || !form.checkIn || !form.checkOut) return;
    const entry = { ...form, id: 'wl' + Date.now(), createdAt: new Date().toISOString() };
    save([...list, entry]);
    setForm({ guestName: '', phone: '', roomType: 'Luxury Double', checkIn: '', checkOut: '', notes: '' });
    setShowAdd(false);
  }

  function removeEntry(id) {
    save(list.filter(e => e.id !== id));
  }

  function convertToBooking(entry) {
    const rooms = mockDb.findWhere('rooms', r => r.type === entry.roomType && r.status === 'clean');
    if (rooms.length === 0) {
      alert('No available rooms of type ' + entry.roomType + '. Check back later.');
      return;
    }
    const room = rooms[0];
    const nights = (new Date(entry.checkOut) - new Date(entry.checkIn)) / 86400000;
    const total = nights * room.baseRate;
    const deposit = total * 0.5;

    const guest = mockDb.insert('guests', {
      fullName: entry.guestName,
      phone: entry.phone || '',
      email: '',
      originCity: '',
      passportNumber: '',
      dietary: '',
      violationFlag: false,
      blacklisted: false
    });

    mockDb.insert('bookings', {
      guestId: guest.id,
      roomId: room.id,
      checkIn: entry.checkIn,
      checkOut: entry.checkOut,
      status: 'confirmed',
      nightlyRate: room.baseRate,
      totalAmount: total,
      depositPaid: 0,
      depositPaidAt: null,
      isGroup: false,
      visitorCount: 1,
      adultsPolicyAccepted: true,
      source: 'waitlist',
      notes: entry.notes || ''
    });

    removeEntry(entry.id);
    alert(`Booking created for ${entry.guestName} in ${room.name}. Total: $${total}, Deposit req: $${deposit}`);
  }

  return (
    <section className="screen">
      <h2>Waitlist Manager</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 12 }}>Pending requests for future availability.</p>

      {list.length === 0 && (
        <AlertBox type="info" title="Empty">
          No entries on the waitlist.
        </AlertBox>
      )}

      {list.map(e => (
        <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--mh-border)' }}>
          <div style={{ fontSize: '.82rem' }}>
            <strong>{e.guestName}</strong>
            <span style={{ color: '#5a6c5f', marginLeft: 6 }}>{e.roomType}</span>
            <div style={{ fontSize: '.72rem', color: '#5a6c5f' }}>
              {e.checkIn} → {e.checkOut} · {e.phone}
              {e.notes && <span style={{ fontStyle: 'italic' }}> — {e.notes}</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
            <Button size="sm" variant="primary" onClick={() => convertToBooking(e)}>Convert</Button>
            <Button size="sm" variant="danger" onClick={() => removeEntry(e.id)}>Remove</Button>
          </div>
        </div>
      ))}

      {showAdd ? (
        <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <input className="input-field" style={{ flex: 1, minWidth: 140 }} placeholder="Guest name" value={form.guestName} onChange={e => setForm({ ...form, guestName: e.target.value })} />
            <input className="input-field" style={{ width: 130 }} placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <select className="input-field" style={{ width: 130 }} value={form.roomType} onChange={e => setForm({ ...form, roomType: e.target.value })}>
              <option value="Luxury Double">Luxury Double</option>
              <option value="Suite">Suite</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <input className="input-field" style={{ width: 130 }} type="date" value={form.checkIn} onChange={e => setForm({ ...form, checkIn: e.target.value })} />
            <input className="input-field" style={{ width: 130 }} type="date" value={form.checkOut} onChange={e => setForm({ ...form, checkOut: e.target.value })} />
            <input className="input-field" style={{ flex: 1, minWidth: 140 }} placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Button size="sm" variant="primary" onClick={addEntry}>Add to Waitlist</Button>
            <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          </div>
        </div>
      ) : (
        <Button size="sm" variant="primary" style={{ marginTop: 8 }} onClick={() => setShowAdd(true)}>+ Add to Waitlist</Button>
      )}
    </section>
  );
}

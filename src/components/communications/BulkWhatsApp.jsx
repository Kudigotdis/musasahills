import { useState, useMemo } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function BulkWhatsApp() {
  const guests = useMemo(() => mockDb.findAll('guests'), []);
  const bookings = useMemo(() => mockDb.findAll('bookings'), []);
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function toggleGuest(id) {
    setSelected(prev => prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]);
  }

  function selectAll() {
    setSelected(guests.map(g => g.id));
  }

  function sendAll() {
    if (!message.trim() || selected.length === 0) return;
    selected.forEach(gid => {
      const g = guests.find(g => g.id === gid);
      const url = `https://wa.me/${g.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    });
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <section className="screen">
      <h2>Bulk WhatsApp</h2>

      {sent && <div style={{ background: '#d4edda', color: '#155724', padding: '8px 12px', borderRadius: 6, marginBottom: 12, fontSize: '.82rem' }}>WhatsApp links opened for {selected.length} guests.</div>}

      <div className="input-group">
        <label className="input-label">Message template</label>
        <textarea className="input-field" rows={3} value={message} onChange={e => setMessage(e.target.value)} placeholder="Dear {name}, ..." />
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        <Button size="sm" variant="ghost" onClick={selectAll}>Select all</Button>
        <Button size="sm" variant="ghost" onClick={() => setSelected([])}>Clear</Button>
        <span style={{ fontSize: '.78rem', color: '#5a6c5f', alignSelf: 'center' }}>{selected.length} selected</span>
      </div>

      {guests.map(g => {
        const guestBookings = bookings.filter(b => b.guestId === g.id);
        const activeBooking = guestBookings.find(b => b.status === 'checked_in' || b.status === 'confirmed');
        const checked = selected.includes(g.id);
        return (
          <label key={g.id} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--mh-border)', cursor: 'pointer'
          }}>
            <input type="checkbox" checked={checked} onChange={() => toggleGuest(g.id)} />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '.82rem', fontWeight: 500 }}>{g.fullName}</span>
              <span style={{ fontSize: '.7rem', color: '#5a6c5f', marginLeft: 6 }}>{g.phone}</span>
            </div>
            {activeBooking && <span style={{ fontSize: '.7rem', color: 'var(--mh-green)' }}>Staying</span>}
          </label>
        );
      })}

      <Button variant="primary" style={{ width: '100%', marginTop: 12 }} disabled={selected.length === 0 || !message.trim()} onClick={sendAll}>
        Open WhatsApp for {selected.length} guest{selected.length !== 1 ? 's' : ''}
      </Button>
    </section>
  );
}

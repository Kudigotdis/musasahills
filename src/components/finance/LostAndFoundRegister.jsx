import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function LostAndFoundRegister() {
  const [items, setItems] = useState(() => mockDb.findAll('lost_and_found'));
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ description: '', roomId: '', foundBy: '' });

  function refresh() {
    setItems(mockDb.findAll('lost_and_found'));
    forceUpdate();
  }

  function claim(id) {
    mockDb.update('lost_and_found', id, { claimed: true, claimedAt: new Date().toISOString() });
    refresh();
  }

  function unclaim(id) {
    mockDb.update('lost_and_found', id, { claimed: false, claimedAt: null });
    refresh();
  }

  function remove(id) {
    mockDb.delete('lost_and_found', id);
    refresh();
  }

  function add() {
    if (!form.description) return;
    mockDb.insert('lost_and_found', {
      description: form.description,
      roomId: Number(form.roomId) || null,
      foundBy: form.foundBy || 'Admin',
      foundAt: new Date().toISOString().slice(0, 10),
      claimed: false
    });
    setForm({ description: '', roomId: '', foundBy: '' });
    setShowAdd(false);
    refresh();
  }

  const rooms = mockDb.findAll('rooms');
  const staff = mockDb.findAll('staff');

  return (
    <section className="screen">
      <h2>Lost & Found Register</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 12 }}>{items.filter(i => !i.claimed).length} unclaimed items</p>

      {items.map(i => (
        <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem', opacity: i.claimed ? 0.6 : 1 }}>
          <div>
            <strong>{i.description}</strong>
            <div style={{ fontSize: '.72rem', color: '#5a6c5f' }}>
              Room {i.roomId || 'N/A'} · Found by: {i.foundBy} · {i.foundAt}
              {i.claimed && <span style={{ color: '#2a5d3a', fontWeight: 600 }}> — Claimed {i.claimedAt ? new Date(i.claimedAt).toLocaleDateString() : ''}</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {i.claimed ? (
              <Button size="sm" variant="secondary" onClick={() => unclaim(i.id)}>Unclaim</Button>
            ) : (
              <Button size="sm" variant="primary" onClick={() => claim(i.id)}>Claim</Button>
            )}
            <Button size="sm" variant="danger" onClick={() => remove(i.id)}>×</Button>
          </div>
        </div>
      ))}

      {showAdd ? (
        <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <input className="input-field" style={{ flex: 1, minWidth: 160 }} placeholder="Description of item" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} autoFocus />
          <select className="input-field" style={{ width: 100 }} value={form.roomId} onChange={e => setForm({ ...form, roomId: e.target.value })}>
            <option value="">Room</option>
            {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <select className="input-field" style={{ width: 100 }} value={form.foundBy} onChange={e => setForm({ ...form, foundBy: e.target.value })}>
            <option value="">Found by</option>
            {staff.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
          <Button size="sm" variant="primary" onClick={add}>Add</Button>
          <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
        </div>
      ) : (
        <Button size="sm" variant="primary" style={{ marginTop: 8 }} onClick={() => setShowAdd(true)}>+ Log Found Item</Button>
      )}
    </section>
  );
}

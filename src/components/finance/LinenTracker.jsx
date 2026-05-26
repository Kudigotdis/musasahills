import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function LinenTracker() {
  const [items, setItems] = useState(() => mockDb.findAll('linen_inventory'));
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  function refresh() {
    setItems(mockDb.findAll('linen_inventory'));
    forceUpdate();
  }

  function addWash(id) {
    const item = mockDb.findById('linen_inventory', id);
    if (!item) return;
    mockDb.update('linen_inventory', id, { quantity: item.quantity, washCount: (item.washCount || 0) + 1 });
    refresh();
  }

  function adjustQty(id, delta) {
    const item = mockDb.findById('linen_inventory', id);
    if (!item) return;
    const newQty = Math.max(0, item.quantity + delta);
    mockDb.update('linen_inventory', id, { quantity: newQty });
    refresh();
  }

  function replace(id) {
    const item = mockDb.findById('linen_inventory', id);
    if (!item) return;
    mockDb.update('linen_inventory', id, { washCount: 0 });
    refresh();
  }

  const rooms = mockDb.findAll('rooms');
  const needsReplace = items.filter(i => i.washCount >= i.replaceAtWashes);

  return (
    <section className="screen">
      <h2>Linen Wear Tracker</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 12 }}>
        {needsReplace.length} items need replacement
      </p>

      {items.map(i => {
        const room = rooms.find(r => r.id === i.roomId);
        const needsReplacement = i.washCount >= i.replaceAtWashes;
        return (
          <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
            <div>
              <strong>{i.itemName}</strong>
              <span style={{ color: '#5a6c5f', fontSize: '.72rem', marginLeft: 6 }}>{room?.name || 'Room ' + i.roomId}</span>
              <div style={{ fontSize: '.72rem', color: '#5a6c5f' }}>
                Qty: {i.quantity} · Washes: {i.washCount}/{i.replaceAtWashes}
                {needsReplacement && <span style={{ color: '#8d2727', fontWeight: 600, marginLeft: 6 }}>REPLACE</span>}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <Button size="sm" variant="secondary" onClick={() => adjustQty(i.id, -1)} disabled={i.quantity <= 0}>−</Button>
              <Button size="sm" variant="secondary" onClick={() => adjustQty(i.id, 1)}>+</Button>
              <Button size="sm" variant="ghost" onClick={() => addWash(i.id)}>+Wash</Button>
              {needsReplacement && <Button size="sm" variant="primary" onClick={() => replace(i.id)}>Replace</Button>}
            </div>
          </div>
        );
      })}
    </section>
  );
}

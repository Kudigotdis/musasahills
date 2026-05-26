import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function SparePartsTracker() {
  const [parts, setParts] = useState(() => mockDb.findAll('spare_parts'));
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  function refresh() {
    setParts(mockDb.findAll('spare_parts'));
    forceUpdate();
  }

  function updateStock(id, delta) {
    const p = mockDb.findById('spare_parts', id);
    if (!p) return;
    const newCount = Math.max(0, p.stockCount + delta);
    mockDb.update('spare_parts', id, { stockCount: newCount });
    refresh();
  }

  function remove(id) {
    if (!confirm('Remove this spare part?')) return;
    mockDb.delete('spare_parts', id);
    refresh();
  }

  function add() {
    mockDb.insert('spare_parts', { name: 'New Part', category: 'mechanical', stockCount: 0, reorderAt: 5, linkedTicketId: null });
    refresh();
  }

  return (
    <section className="screen">
      <h2>Spare Parts Tracker</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 8 }}>Track maintenance spare parts and reorder levels.</p>

      {parts.map(p => {
        const needsReorder = p.stockCount <= p.reorderAt;
        return (
          <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
            <div>
              <strong>{p.name}</strong>
              <span style={{ fontSize: '.72rem', color: '#5a6c5f', marginLeft: 6 }}>{p.category}</span>
              {needsReorder && <span style={{ marginLeft: 6, fontSize: '.7rem', color: '#8d2727', fontWeight: 600 }}>REORDER</span>}
              {p.linkedTicketId && <span style={{ marginLeft: 6, fontSize: '.7rem', color: '#b6964d' }}>Ticket #{p.linkedTicketId}</span>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Button size="sm" variant="secondary" onClick={() => updateStock(p.id, -1)} disabled={p.stockCount <= 0}>−</Button>
              <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{p.stockCount}</span>
              <Button size="sm" variant="secondary" onClick={() => updateStock(p.id, 1)}>+</Button>
              <span style={{ fontSize: '.72rem', color: '#999' }}>/ {p.reorderAt}</span>
              <Button size="sm" variant="danger" onClick={() => remove(p.id)}>×</Button>
            </div>
          </div>
        );
      })}
      <Button size="sm" variant="primary" style={{ marginTop: 8 }} onClick={add}>+ Add Part</Button>
    </section>
  );
}

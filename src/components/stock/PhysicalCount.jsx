import { useState } from 'react';
import { useStockItems, useLowStock, useShoppingList } from '../../hooks/useStock';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function PhysicalCount() {
  const items = useStockItems();
  const [counts, setCounts] = useState(() => items.reduce((acc, i) => ({ ...acc, [i.id]: i.currentCount }), {}));
  const [auditMode, setAuditMode] = useState(false);

  function updateCount(itemId, val) {
    setCounts(prev => ({ ...prev, [itemId]: Math.max(0, val) }));
  }

  function saveAudit() {
    items.forEach(item => {
      const newCount = counts[item.id];
      if (newCount !== undefined) {
        mockDb.update('stock_items', item.id, { currentCount: newCount, lastAudited: new Date().toISOString() });
      }
    });
    setAuditMode(false);
  }

  return (
    <section className="screen">
      <h2>Stock Audit</h2>

      {!auditMode ? (
        <div style={{ textAlign: 'center', padding: 32 }}>
          <p style={{ marginBottom: 16 }}>No audit today. Begin a Sunday count to get started.</p>
          <Button variant="primary" onClick={() => setAuditMode(true)}>+ Begin Sunday Count</Button>
        </div>
      ) : (
        <div>
          {items.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--mh-border)' }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '.82rem', fontWeight: 500 }}>{item.name}</span>
                <span style={{ fontSize: '.7rem', color: '#5a6c5f', marginLeft: 6 }}>{item.category} · Par: {item.parLevel}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Button size="sm" variant="secondary" type="button" onClick={() => updateCount(item.id, (counts[item.id] || 0) - 1)}>−</Button>
                <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{counts[item.id] || 0}</span>
                <Button size="sm" variant="secondary" type="button" onClick={() => updateCount(item.id, (counts[item.id] || 0) + 1)}>+</Button>
              </div>
              {(counts[item.id] || 0) < item.parLevel && (
                <span style={{ color: '#8d2727', fontSize: '.7rem' }}>Deficit: {item.parLevel - (counts[item.id] || 0)}</span>
              )}
            </div>
          ))}
          <Button variant="primary" onClick={saveAudit} style={{ width: '100%', marginTop: 12 }}>Save Audit</Button>
        </div>
      )}
    </section>
  );
}

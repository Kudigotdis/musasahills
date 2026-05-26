import { useState } from 'react';
import { useShoppingList } from '../../hooks/useStock';
import Button from '../shared/Button';

export default function ShoppingList() {
  const items = useShoppingList();
  const [ordered, setOrdered] = useState({});

  function toggleOrdered(id) {
    setOrdered(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function exportList() {
    const text = '=== PURCHASING MATRIX ===\n\n' +
      items.map(i => `${ordered[i.id] ? '[X]' : '[ ]'} ${i.name} — Order ${i.orderQuantity} ${i.unit}`).join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `shopping-list-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(blob);
  }

  if (items.length === 0) return (
    <section className="screen">
      <h2>Shopping List</h2>
      <p>All items are at or above par level.</p>
    </section>
  );

  return (
    <section className="screen">
      <h2>Shopping List</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f' }}>{items.length} items below par level</p>
      {items.map(item => (
        <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--mh-border)', cursor: 'pointer' }}>
          <input type="checkbox" checked={!!ordered[item.id]} onChange={() => toggleOrdered(item.id)} />
          <span style={{ flex: 1, fontSize: '.82rem', textDecoration: ordered[item.id] ? 'line-through' : 'none', opacity: ordered[item.id] ? .5 : 1 }}>
            {item.name}
          </span>
          <span style={{ fontSize: '.78rem', color: '#5a6c5f' }}>Order {item.orderQuantity} {item.unit}</span>
        </label>
      ))}
      <Button variant="secondary" onClick={exportList} style={{ marginTop: 12 }}>Export to File</Button>
    </section>
  );
}

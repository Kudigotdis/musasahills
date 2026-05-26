import { useState, useReducer } from 'react';
import Button from '../shared/Button';

export default function SupplierManagement() {
  const [suppliers, setSuppliers] = useState(() => {
    const saved = localStorage.getItem('musasa-suppliers');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Zimbabwe Foods Ltd', contact: '+263712345678', category: 'kitchen', leadDays: 3, minOrder: 50, isActive: true },
      { id: 2, name: 'National Beverages', contact: '+263776543210', category: 'bar', leadDays: 2, minOrder: 100, isActive: true },
      { id: 3, name: 'CleanCo Supplies', contact: '+263734567890', category: 'ops', leadDays: 5, minOrder: 25, isActive: true }
    ];
  });
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [showAdd, setShowAdd] = useState(false);
  const [newSup, setNewSup] = useState({ name: '', contact: '', category: 'kitchen', leadDays: 3, minOrder: 0 });

  function saveSuppliers(updated) {
    setSuppliers(updated);
    localStorage.setItem('musasa-suppliers', JSON.stringify(updated));
    forceUpdate();
  }

  function toggle(id) {
    saveSuppliers(suppliers.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  }

  function remove(id) {
    if (!confirm('Remove this supplier?')) return;
    saveSuppliers(suppliers.filter(s => s.id !== id));
  }

  function add() {
    if (!newSup.name) return;
    saveSuppliers([...suppliers, { ...newSup, id: Date.now() }]);
    setNewSup({ name: '', contact: '', category: 'kitchen', leadDays: 3, minOrder: 0 });
    setShowAdd(false);
  }

  return (
    <section className="screen">
      <h2>Supplier Management</h2>

      {suppliers.map(s => (
        <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem', opacity: s.isActive ? 1 : 0.5 }}>
          <div>
            <strong>{s.name}</strong>
            <span style={{ display: 'block', fontSize: '.72rem', color: '#5a6c5f' }}>{s.contact} · {s.category} · Lead: {s.leadDays}d · Min: ${s.minOrder}</span>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            <Button size="sm" variant={s.isActive ? 'secondary' : 'primary'} onClick={() => toggle(s.id)}>{s.isActive ? 'Disable' : 'Enable'}</Button>
            <Button size="sm" variant="danger" onClick={() => remove(s.id)}>×</Button>
          </div>
        </div>
      ))}

      {showAdd ? (
        <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <input className="input-field" style={{ width: 130 }} placeholder="Name" value={newSup.name} onChange={e => setNewSup({ ...newSup, name: e.target.value })} />
          <input className="input-field" style={{ width: 120 }} placeholder="Contact" value={newSup.contact} onChange={e => setNewSup({ ...newSup, contact: e.target.value })} />
          <select className="input-field" style={{ width: 90 }} value={newSup.category} onChange={e => setNewSup({ ...newSup, category: e.target.value })}>
            <option value="kitchen">Kitchen</option>
            <option value="bar">Bar</option>
            <option value="ops">Ops</option>
            <option value="linen">Linen</option>
          </select>
          <input className="input-field" style={{ width: 50 }} type="number" placeholder="Lead" value={newSup.leadDays} onChange={e => setNewSup({ ...newSup, leadDays: Number(e.target.value) })}
          /> days
          <input className="input-field" style={{ width: 60 }} type="number" placeholder="Min $" value={newSup.minOrder} onChange={e => setNewSup({ ...newSup, minOrder: Number(e.target.value) })} />
          <Button size="sm" variant="primary" onClick={add}>Add</Button>
          <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
        </div>
      ) : (
        <Button size="sm" variant="primary" style={{ marginTop: 8 }} onClick={() => setShowAdd(true)}>+ Add Supplier</Button>
      )}
    </section>
  );
}

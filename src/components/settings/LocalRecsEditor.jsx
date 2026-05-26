import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const CATEGORIES = ['restaurant', 'tour', 'transport', 'shop', 'other'];

export default function LocalRecsEditor() {
  const [recs, setRecs] = useState(() => mockDb.findAll('local_recommendations'));
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  function refresh() {
    setRecs(mockDb.findAll('local_recommendations'));
    forceUpdate();
  }

  function toggle(id) {
    const r = mockDb.findById('local_recommendations', id);
    if (!r) return;
    mockDb.update('local_recommendations', id, { isActive: !r.isActive });
    refresh();
  }

  function remove(id) {
    mockDb.delete('local_recommendations', id);
    refresh();
  }

  function add() {
    mockDb.insert('local_recommendations', {
      name: 'New Place',
      category: 'restaurant',
      distanceKm: 1,
      priceRange: '$$',
      transportZones: { 1: 20, 2: 35, 3: 60 },
      isActive: true
    });
    refresh();
  }

  function update(id, field, value) {
    mockDb.update('local_recommendations', id, { [field]: value });
    refresh();
  }

  return (
    <div>
      {recs.map(r => (
        <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem', opacity: r.isActive ? 1 : 0.5 }}>
          <input className="input-field" style={{ width: 120 }} value={r.name} onChange={e => update(r.id, 'name', e.target.value)} />
          <select className="input-field" style={{ width: 90 }} value={r.category} onChange={e => update(r.id, 'category', e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input className="input-field" style={{ width: 50 }} type="number" step="0.1" value={r.distanceKm} onChange={e => update(r.id, 'distanceKm', Number(e.target.value))} />
          <span style={{ fontSize: '.7rem', color: '#5a6c5f' }}>km</span>
          <Button size="sm" variant={r.isActive ? 'secondary' : 'primary'} onClick={() => toggle(r.id)}>{r.isActive ? 'Disable' : 'Enable'}</Button>
          <Button size="sm" variant="danger" onClick={() => remove(r.id)}>×</Button>
        </div>
      ))}
      <Button size="sm" variant="primary" style={{ marginTop: 6 }} onClick={add}>+ Add Recommendation</Button>
    </div>
  );
}

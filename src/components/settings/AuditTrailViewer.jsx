import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';

export default function AuditTrailViewer() {
  const [filter, setFilter] = useState('');
  const entries = (() => {
    let all = mockDb.findAll('audit_trail').map(a => {
      const s = mockDb.findById('staff', a.staffId);
      return { ...a, staffName: s ? s.name : 'Unknown' };
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (filter) {
      const q = filter.toLowerCase();
      all = all.filter(e => e.action.toLowerCase().includes(q) || e.staffName.toLowerCase().includes(q) || e.entity?.toLowerCase().includes(q));
    }
    return all.slice(0, 50);
  })();

  return (
    <div>
      <input className="input-field" style={{ marginBottom: 8 }} placeholder="Filter by action, staff, entity..." value={filter} onChange={e => setFilter(e.target.value)} />
      <div style={{ maxHeight: 300, overflowY: 'auto', fontSize: '.78rem' }}>
        {entries.length === 0 && <p style={{ color: '#5a6c5f', margin: 0 }}>No matching entries.</p>}
        {entries.map(e => (
          <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <div>
              <span style={{ fontWeight: 600 }}>{e.staffName}</span>
              <span style={{ color: '#5a6c5f' }}> — {e.action}</span>
              {e.entity && <span style={{ color: '#b6964d', marginLeft: 4 }}>({e.entity} #{e.entityId})</span>}
            </div>
            <span style={{ color: '#999' }}>{e.createdAt}</span>
          </div>
        ))}
      </div>
      <p style={{ fontSize: '.7rem', color: '#999', margin: '4px 0 0' }}>Showing last {entries.length} of {mockDb.count('audit_trail')} entries</p>
    </div>
  );
}

import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';
const ROLES = ['admin', 'cleaner', 'driver', 'kitchen'];
import Button from '../shared/Button';

export default function StaffAccountManager() {
  const [staff, setStaff] = useState(() => mockDb.findAll('staff'));
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('cleaner');
  const [newPin, setNewPin] = useState('');

  function refresh() {
    setStaff(mockDb.findAll('staff'));
  }

  function toggleActive(id) {
    const s = mockDb.findById('staff', id);
    if (!s) return;
    mockDb.update('staff', id, { isActive: !s.isActive });
    refresh();
  }

  function remove(id) {
    if (!confirm('Remove this staff account?')) return;
    mockDb.delete('staff', id);
    refresh();
  }

  function add() {
    if (!newName || !newPin || newPin.length < 4) return;
    mockDb.insert('staff', {
      name: newName,
      role: newRole,
      pinHash: newPin,
      isActive: true
    });
    setNewName('');
    setNewPin('');
    setShowAdd(false);
    refresh();
  }

  return (
    <div>
      {staff.map(s => (
        <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
          <div>
            <span style={{ opacity: s.isActive ? 1 : 0.5 }}>{s.name}</span>
            <span className={`badge badge-${s.role}`} style={{ marginLeft: 6 }}>{s.role}</span>
            {!s.isActive && <span style={{ marginLeft: 6, fontSize: '.7rem', color: '#999' }}>inactive</span>}
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            <Button size="sm" variant={s.isActive ? 'warning' : 'secondary'} onClick={() => toggleActive(s.id)}>
              {s.isActive ? 'Deactivate' : 'Activate'}
            </Button>
            <Button size="sm" variant="danger" onClick={() => remove(s.id)}>Remove</Button>
          </div>
        </div>
      ))}
      {showAdd ? (
        <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <input className="input-field" style={{ width: 140 }} placeholder="Name" value={newName} onChange={e => setNewName(e.target.value)} />
          <select className="input-field" style={{ width: 100 }} value={newRole} onChange={e => setNewRole(e.target.value)}>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <input className="input-field" style={{ width: 80 }} type="password" placeholder="PIN" maxLength={4} value={newPin} onChange={e => setNewPin(e.target.value.replace(/\D/g, ''))} />
          <Button size="sm" variant="primary" onClick={add}>Add</Button>
          <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
        </div>
      ) : (
        <Button size="sm" variant="primary" style={{ marginTop: 8 }} onClick={() => setShowAdd(true)}>+ Add Staff</Button>
      )}
    </div>
  );
}

import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import { format } from 'date-fns';

export default function StaffScheduler() {
  const [shifts, setShifts] = useState(() => mockDb.findAll('staff_shifts'));
  const [staff] = useState(() => mockDb.findAll('staff'));
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ staffId: '', shiftDate: '', startTime: '08:00', endTime: '16:00', assignedRooms: '' });

  function refresh() {
    setShifts(mockDb.findAll('staff_shifts'));
    forceUpdate();
  }

  function addShift() {
    if (!form.staffId || !form.shiftDate) return;
    mockDb.insert('staff_shifts', {
      staffId: form.staffId,
      shiftDate: form.shiftDate,
      startTime: form.startTime,
      endTime: form.endTime,
      assignedRooms: form.assignedRooms ? form.assignedRooms.split(',').map(Number).filter(Boolean) : [],
      status: 'scheduled'
    });
    setForm({ staffId: '', shiftDate: '', startTime: '08:00', endTime: '16:00', assignedRooms: '' });
    setShowAdd(false);
    refresh();
  }

  function updateStatus(id, status) {
    mockDb.update('staff_shifts', id, { status });
    refresh();
  }

  function remove(id) {
    mockDb.delete('staff_shifts', id);
    refresh();
  }

  const sortedShifts = [...shifts].sort((a, b) => new Date(b.shiftDate) - new Date(a.shiftDate));
  const rooms = mockDb.findAll('rooms');

  return (
    <section className="screen">
      <h2>Staff Scheduling</h2>

      <div style={{ display: 'grid', gap: 4, marginBottom: 12 }}>
        {['scheduled', 'clocked_in', 'completed'].map(status => {
          const count = shifts.filter(s => s.status === status).length;
          return (
            <div key={status} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.78rem', padding: '4px 8px', background: 'var(--mh-light)', borderRadius: 6 }}>
              <span style={{ textTransform: 'capitalize' }}>{status.replace('_', ' ')}</span>
              <span style={{ fontWeight: 600 }}>{count}</span>
            </div>
          );
        })}
      </div>

      {sortedShifts.map(s => {
        const staffMember = staff.find(st => st.id === s.staffId);
        return (
          <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
            <div>
              <strong>{staffMember?.name || 'Unknown'}</strong>
              <span className={`badge badge-${s.status}`} style={{ marginLeft: 6 }}>{s.status}</span>
              <div style={{ fontSize: '.72rem', color: '#5a6c5f' }}>
                {s.shiftDate} · {s.startTime}–{s.endTime}
                {s.assignedRooms?.length > 0 && <span> · Rooms: {s.assignedRooms.join(', ')}</span>}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {s.status === 'scheduled' && <Button size="sm" variant="primary" onClick={() => updateStatus(s.id, 'clocked_in')}>Clock In</Button>}
              {s.status === 'clocked_in' && <Button size="sm" variant="secondary" onClick={() => updateStatus(s.id, 'completed')}>Complete</Button>}
              <Button size="sm" variant="danger" onClick={() => remove(s.id)}>×</Button>
            </div>
          </div>
        );
      })}

      {showAdd ? (
        <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <select className="input-field" style={{ width: 120 }} value={form.staffId} onChange={e => setForm({ ...form, staffId: e.target.value })}>
            <option value="">Staff</option>
            {staff.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <input className="input-field" style={{ width: 120 }} type="date" value={form.shiftDate} onChange={e => setForm({ ...form, shiftDate: e.target.value })} />
          <input className="input-field" style={{ width: 70 }} type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} />
          <input className="input-field" style={{ width: 70 }} type="time" value={form.endTime} onChange={e => setForm({ ...form, endTime: e.target.value })} />
          <input className="input-field" style={{ width: 100 }} placeholder="Rooms (1,2,3)" value={form.assignedRooms} onChange={e => setForm({ ...form, assignedRooms: e.target.value })} />
          <Button size="sm" variant="primary" onClick={addShift}>Add Shift</Button>
          <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
        </div>
      ) : (
        <Button size="sm" variant="primary" style={{ marginTop: 8 }} onClick={() => setShowAdd(true)}>+ Add Shift</Button>
      )}
    </section>
  );
}

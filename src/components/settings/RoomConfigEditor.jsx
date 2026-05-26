import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import TextInput from '../shared/TextInput';

export default function RoomConfigEditor() {
  const [rooms, setRooms] = useState(() => mockDb.findAll('rooms'));
  const [editingId, setEditingId] = useState(null);
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  function save(id, field, value) {
    mockDb.update('rooms', id, { [field]: value });
    setRooms(mockDb.findAll('rooms'));
    setEditingId(null);
    forceUpdate();
  }

  return (
    <div>
      {rooms.map(r => (
        <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
          {editingId === r.id ? (
            <div style={{ flex: 1, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <input className="input-field" style={{ width: 140 }} defaultValue={r.name} onBlur={e => save(r.id, 'name', e.target.value)} autoFocus />
              <input className="input-field" style={{ width: 70 }} type="number" defaultValue={r.baseRate} onBlur={e => save(r.id, 'baseRate', Number(e.target.value))} />
              <input className="input-field" style={{ width: 70 }} type="number" defaultValue={r.floorRate} onBlur={e => save(r.id, 'floorRate', Number(e.target.value))} />
              <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Done</Button>
            </div>
          ) : (
            <>
              <span><strong>{r.name}</strong> <span style={{ color: '#5a6c5f', fontSize: '.75rem' }}>{r.type}</span></span>
              <span>${r.baseRate} <span style={{ color: '#5a6c5f', fontSize: '.7rem' }}>floor: ${r.floorRate}</span></span>
              <Button size="sm" variant="ghost" onClick={() => setEditingId(r.id)}>Edit</Button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

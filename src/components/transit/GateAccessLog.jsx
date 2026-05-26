import { useState, useReducer } from 'react';
import { useGateLog } from '../../hooks/useTransit';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import Modal from '../shared/Modal';

export default function GateAccessLog() {
  const [key, refresh] = useReducer(x => x + 1, 0);
  const log = useGateLog();
  const [showEntry, setShowEntry] = useState(false);
  const [name, setName] = useState('');
  const [vehicle, setVehicle] = useState('');

  function logEntry(e) {
    e.preventDefault();
    mockDb.insert('gate_log', {
      visitorName: name,
      vehicleReg: vehicle,
      entryTime: new Date().toISOString(),
      exitTime: null,
      clearedBy: null,
      status: 'on_site'
    });
    setName('');
    setVehicle('');
    setShowEntry(false);
    refresh();
  }

  return (
    <section className="screen">
      <h2>Gate Access Log</h2>

      <Button variant="primary" onClick={() => setShowEntry(true)} style={{ marginBottom: 12 }}>+ Log New Visitor Entry</Button>

      {log.length === 0 ? (
        <p style={{ color: '#5a6c5f', fontSize: '.82rem' }}>No entries today.</p>
      ) : (
        log.map(entry => (
          <div key={entry.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <div>
              <strong style={{ fontSize: '.82rem' }}>{entry.visitorName}</strong>
              <p style={{ fontSize: '.72rem', color: '#5a6c5f', margin: '2px 0 0' }}>
                {entry.vehicleReg} · {entry.entryTime ? new Date(entry.entryTime).toLocaleString() : ''}
              </p>
            </div>
            <span className={`badge badge-${entry.status}`}>{entry.status === 'on_site' ? 'On Site' : 'Cleared'}</span>
          </div>
        ))
      )}

      <Modal isOpen={showEntry} onClose={() => setShowEntry(false)} title="Log Visitor Entry">
        <form onSubmit={logEntry}>
          <div className="input-group">
            <label className="input-label">Visitor Name</label>
            <input className="input-field" value={name} onChange={e => setName(e.target.value)} required placeholder="Full name" />
          </div>
          <div className="input-group">
            <label className="input-label">Vehicle Registration</label>
            <input className="input-field" value={vehicle} onChange={e => setVehicle(e.target.value)} placeholder="e.g. ABC 1234" />
          </div>
          <Button variant="primary" type="submit" style={{ width: '100%' }}>Log Entry</Button>
        </form>
      </Modal>
    </section>
  );
}

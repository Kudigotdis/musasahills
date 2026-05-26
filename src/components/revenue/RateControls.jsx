import { useState } from 'react';
import { useRateControls } from '../../hooks/useRevenue';
import { mockDb } from '../../lib/mockDb';
import { FLOOR_RATE, MAX_BASE_RATE } from '../../lib/constants';
import Button from '../shared/Button';

export default function RateControls() {
  const rooms = useRateControls();
  const [rates, setRates] = useState(() => rooms.reduce((acc, r) => ({ ...acc, [r.id]: r.baseRate }), {}));
  const [error, setError] = useState('');

  function updateRate(roomId, val) {
    const num = Number(val);
    if (num < FLOOR_RATE) {
      setError(`Minimum rate is $${FLOOR_RATE}. Room reset to floor.`);
      setRates(prev => ({ ...prev, [roomId]: FLOOR_RATE }));
      setTimeout(() => setError(''), 2000);
      return;
    }
    setError('');
    setRates(prev => ({ ...prev, [roomId]: Math.min(num, MAX_BASE_RATE) }));
  }

  function commit() {
    rooms.forEach(r => {
      const newRate = rates[r.id];
      if (newRate && newRate !== r.baseRate) {
        mockDb.update('rooms', r.id, { baseRate: newRate });
      }
    });
  }

  return (
    <section className="screen">
      <h2>Rate Controls</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f' }}>Floor: ${FLOOR_RATE} · Max: ${MAX_BASE_RATE}</p>

      {error && (
        <div style={{ border: '1px solid #ef4444', borderRadius: 8, padding: 8, background: 'rgba(239,68,68,.08)', marginBottom: 10, fontSize: '.78rem', color: '#8d2727' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gap: 6 }}>
        {rooms.map(r => (
          <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, border: '1px solid var(--mh-border)', borderRadius: 8 }}>
            <span style={{ flex: 1, fontSize: '.82rem', fontWeight: 500 }}>{r.name}</span>
            <span style={{ fontSize: '.72rem', color: '#5a6c5f', minWidth: 60 }}>Floor: ${FLOOR_RATE}</span>
            <input
              type="range"
              min={FLOOR_RATE}
              max={MAX_BASE_RATE}
              value={rates[r.id] || r.baseRate}
              onChange={e => updateRate(r.id, e.target.value)}
              style={{ width: 120 }}
            />
            <span style={{ fontWeight: 700, minWidth: 48, textAlign: 'right' }}>${rates[r.id] || r.baseRate}</span>
          </div>
        ))}
      </div>

      <Button variant="primary" onClick={commit} style={{ marginTop: 12 }}>Commit & Push</Button>
    </section>
  );
}

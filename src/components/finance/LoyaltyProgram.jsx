import { useState, useMemo } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const TIERS = [
  { name: 'Bronze', minPoints: 0, multiplier: 1, color: '#cd7f32' },
  { name: 'Silver', minPoints: 500, multiplier: 1.15, color: '#c0c0c0' },
  { name: 'Gold', minPoints: 1500, multiplier: 1.3, color: '#ffd700' },
  { name: 'Platinum', minPoints: 3000, multiplier: 1.5, color: '#e5e4e2' }
];

function toTier(points) {
  return [...TIERS].reverse().find(t => points >= t.minPoints) || TIERS[0];
}

export default function LoyaltyProgram() {
  const allGuests = useMemo(() => mockDb.findAll('guests'), []);
  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('musasa-loyalty-points');
    return saved ? JSON.parse(saved) : allGuests.reduce((a, g) => ({ ...a, [g.id]: Math.floor(Math.random() * 4000) }), {});
  });
  const [log, setLog] = useState(() => {
    const saved = localStorage.getItem('musasa-loyalty-log');
    return saved ? JSON.parse(saved) : [];
  });
  const [adjustId, setAdjustId] = useState(null);
  const [adjustPoints, setAdjustPoints] = useState('');
  const [reason, setReason] = useState('');

  function persist(newPoints, newLog) {
    localStorage.setItem('musasa-loyalty-points', JSON.stringify(newPoints));
    localStorage.setItem('musasa-loyalty-log', JSON.stringify(newLog));
    setPoints(newPoints);
    setLog(newLog);
  }

  function awardPoints(guestId, amount, note) {
    const entry = { guestId, amount, note, at: new Date().toISOString() };
    const newPoints = { ...points, [guestId]: (points[guestId] || 0) + amount };
    persist(newPoints, [entry, ...log].slice(0, 200));
  }

  function handleAdjust(e) {
    e.preventDefault();
    const amt = parseInt(adjustPoints, 10);
    if (!amt) return;
    awardPoints(adjustId, amt, reason || 'Manual adjustment');
    setAdjustId(null);
    setAdjustPoints('');
    setReason('');
  }

  return (
    <section className="screen">
      <h2>Loyalty Program</h2>

      {adjustId && (
        <div style={{ background: 'var(--mh-light)', borderRadius: 8, padding: 12, marginBottom: 12 }}>
          <form onSubmit={handleAdjust}>
            <p style={{ fontSize: '.82rem', marginBottom: 8, fontWeight: 600 }}>
              Adjust points for {allGuests.find(g => g.id === adjustId)?.fullName}
            </p>
            <input className="input-field" type="number" placeholder="Points" style={{ marginBottom: 6 }} value={adjustPoints} onChange={e => setAdjustPoints(e.target.value)} />
            <input className="input-field" placeholder="Reason" style={{ marginBottom: 6 }} value={reason} onChange={e => setReason(e.target.value)} />
            <div style={{ display: 'flex', gap: 6 }}>
              <Button variant="primary" type="submit">Apply</Button>
              <Button variant="ghost" type="button" onClick={() => setAdjustId(null)}>Cancel</Button>
            </div>
          </form>
        </div>
      )}

      {allGuests.map(g => {
        const pts = points[g.id] || 0;
        const tier = toTier(pts);
        return (
          <div key={g.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <div style={{ flex: 1 }}>
              <span style={{ fontWeight: 500, fontSize: '.82rem' }}>{g.fullName}</span>
              <span style={{ marginLeft: 6, fontSize: '.7rem', color: '#5a6c5f' }}>{g.email}</span>
            </div>
            <span style={{ color: tier.color, fontWeight: 700, fontSize: '.8rem' }}>{tier.name}</span>
            <span style={{ fontWeight: 600, fontSize: '.9rem', minWidth: 48, textAlign: 'right' }}>{pts}</span>
            <Button size="sm" variant="ghost" onClick={() => setAdjustId(g.id)}>+/-</Button>
          </div>
        );
      })}

      {log.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h4 style={{ fontSize: '.78rem', marginBottom: 6, color: '#5a6c5f' }}>Recent Activity</h4>
          {log.slice(0, 10).map((e, i) => (
            <div key={i} style={{ fontSize: '.72rem', color: '#5a6c5f', padding: '2px 0' }}>
              {allGuests.find(g => g.id === e.guestId)?.fullName} — {e.amount > 0 ? '+' : ''}{e.amount} pts — {e.note}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

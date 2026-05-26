import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export function EmptyStock() {
  const items = mockDb.findAll('stock_items');
  const below = items.filter(i => (i.currentCount || 0) < (i.parLevel || 0));
  return (
    <section className="screen">
      <h2>Stock Overview</h2>
      {below.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 24 }}>
          <p style={{ color: '#4caf50', marginBottom: 8 }}>✓ All items at or above par levels</p>
          <Button variant="secondary" onClick={() => window.location.hash = '#/app/stock/4b'}>Start physical count</Button>
        </div>
      ) : (
        below.map(i => (
          <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
            <span>{i.name}</span>
            <span style={{ color: '#d32f2f' }}>{i.currentCount}/{i.parLevel} {i.unit}</span>
          </div>
        ))
      )}
    </section>
  );
}

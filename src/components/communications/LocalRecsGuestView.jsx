import { useState, useMemo } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const CAT_ICONS = { restaurant: '🍽️', tour: '🌿', transport: '🚗', shop: '🛍️', other: '📍' };

export default function LocalRecsGuestView() {
  const allRecs = useMemo(() => mockDb.findAll('local_recommendations'), []);
  const [filter, setFilter] = useState('');

  const filtered = filter ? allRecs.filter(r => r.category === filter || r.name.toLowerCase().includes(filter.toLowerCase())) : allRecs;

  return (
    <section className="screen">
      <h2>Explore Nearby</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 12 }}>Handpicked recommendations from the Musasa Hills team.</p>

      <div style={{ display: 'flex', gap: 4, marginBottom: 12, flexWrap: 'wrap' }}>
        {['', 'restaurant', 'tour', 'transport', 'shop'].map(cat => (
          <Button key={cat} size="sm" variant={filter === cat ? 'primary' : 'secondary'} onClick={() => setFilter(cat)}>
            {cat || 'All'}
          </Button>
        ))}
      </div>

      {filtered.length === 0 && <p style={{ color: '#5a6c5f', fontSize: '.82rem', textAlign: 'center', padding: 24 }}>No recommendations found.</p>}

      {filtered.map(r => (
        <div key={r.id} style={{ padding: '10px 12px', marginBottom: 8, borderRadius: 8, border: '1px solid var(--mh-border)', background: 'var(--mh-light)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '1rem', marginRight: 6 }}>{CAT_ICONS[r.category] || '📍'}</span>
              <strong style={{ fontSize: '.9rem' }}>{r.name}</strong>
              <span style={{ fontSize: '.7rem', color: '#5a6c5f', marginLeft: 6 }}>{r.category} · {r.distanceKm}km</span>
            </div>
            <span style={{ fontSize: '.82rem', fontWeight: 600, color: 'var(--mh-green)' }}>{r.priceRange}</span>
          </div>
          <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
            <Button size="sm" variant="secondary" onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(r.name)}`, '_blank')}>Map</Button>
            <Button size="sm" variant="secondary" onClick={() => window.open(`https://wa.me/?text=I%27m%20interested%20in%20${encodeURIComponent(r.name)}%20at%20Musasa%20Hills`, '_blank')}>Inquire</Button>
          </div>
          {r.transportZones && (
            <div style={{ marginTop: 4, fontSize: '.68rem', color: '#5a6c5f' }}>
              Transport: {Object.entries(r.transportZones).map(([z, fare]) => `Zone ${z}: $${fare}`).join(' · ')}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

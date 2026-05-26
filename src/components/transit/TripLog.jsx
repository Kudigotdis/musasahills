import { useReducer } from 'react';
import { useTransitTrips } from '../../hooks/useTransit';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function TripLog() {
  const [key, refresh] = useReducer(x => x + 1, 0);
  const trips = useTransitTrips();

  return (
    <section className="screen">
      <h2>Trip Log</h2>
      {trips.length === 0 ? (
        <p style={{ textAlign: 'center', padding: 20, color: '#5a6c5f' }}>No trips today.</p>
      ) : (
        trips.map(trip => (
          <div key={trip.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '.82rem' }}>{trip.destination}</strong>
              <p style={{ fontSize: '.72rem', color: '#5a6c5f', margin: '2px 0 0' }}>
                Driver: {trip.driver?.name || 'Unassigned'} · ${trip.zoneFare}
                {trip.dispatchedAt && ` · ${new Date(trip.dispatchedAt).toLocaleString().split(',')[0]}`}
              </p>
            </div>
            <span className={`badge badge-${trip.status}`}>{trip.status === 'en_route' ? 'En Route' : trip.status}</span>
            {trip.status !== 'complete' && (
              <Button size="sm" variant="success" onClick={() => {
                mockDb.update('transit_trips', trip.id, { status: 'complete', completedAt: new Date().toISOString() });
                refresh();
              }}>
                Mark Done
              </Button>
            )}
          </div>
        ))
      )}
    </section>
  );
}

import { useState } from 'react';
import { useTransitTrips } from '../../hooks/useTransit';
import { useBookings } from '../../hooks/useBookings';
import { useStaffByRole } from '../../hooks/useStaff';
import { useVisitorCount } from '../../hooks/useBookings';
import { mockDb } from '../../lib/mockDb';
import { ZONES, MAX_VISITORS } from '../../lib/constants';
import Button from '../shared/Button';
import BottomDrawer from '../shared/BottomDrawer';

export default function DispatchPanel() {
  const bookings = useBookings();
  const drivers = useStaffByRole('driver');
  const [open, setOpen] = useState(false);
  const [zoneId, setZoneId] = useState(null);
  const [bookingId, setBookingId] = useState('');
  const [driverId, setDriverId] = useState('');
  const visitorCount = useVisitorCount();

  const selectedZone = zoneId ? ZONES[zoneId] : null;
  const checkedIn = bookings.filter(b => b.status === 'checked_in');

  function dispatch() {
    mockDb.insert('transit_trips', {
      bookingId, driverId, zone: zoneId,
      zoneFare: selectedZone?.fare || 0,
      destination: selectedZone?.label || '',
      status: 'en_route',
      dispatchedAt: new Date().toISOString(),
      completedAt: null
    });
    setOpen(false);
  }

  return (
    <section className="screen">
      <h2>Dispatch Panel</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, padding: 8, border: '1px solid var(--mh-border)', borderRadius: 8 }}>
        <span style={{ fontSize: '.78rem' }}>Visitor Radar:</span>
        <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'var(--mh-light)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ width: `${(visitorCount / MAX_VISITORS) * 100}%`, height: '100%', background: visitorCount >= MAX_VISITORS ? '#ef4444' : '#22c55e', borderRadius: 4, transition: 'width .3s' }} />
        </div>
        <span style={{ fontWeight: 700, fontSize: '.82rem' }}>{visitorCount}/{MAX_VISITORS}</span>
      </div>

      {Object.entries(ZONES).map(([id, zone]) => (
        <div
          key={id}
          onClick={() => { setZoneId(Number(id)); setOpen(true); }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', border: `1px solid ${zoneId === Number(id) ? 'var(--mh-gold)' : 'var(--mh-border)'}`, borderRadius: 10, marginBottom: 6, cursor: 'pointer', background: zoneId === Number(id) ? 'rgba(182,150,77,.1)' : '#fff' }}
        >
          <span style={{ fontWeight: 500, fontSize: '.82rem' }}>🗺️ {zone.label}</span>
          <span style={{ fontWeight: 700 }}>${zone.fare}</span>
        </div>
      ))}

      <BottomDrawer isOpen={open} onClose={() => setOpen(false)} title={`Dispatch: ${selectedZone?.label} ($${selectedZone?.fare})`}>
        <div className="input-group">
          <label className="input-label">Guest / Booking</label>
          <select className="input-field" value={bookingId} onChange={e => setBookingId(e.target.value)}>
            <option value="">Select booking</option>
            {checkedIn.map(b => (
              <option key={b.id} value={b.id}>{b.guest?.fullName} — {b.room?.name}</option>
            ))}
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Driver</label>
          <select className="input-field" value={driverId} onChange={e => setDriverId(e.target.value)}>
            <option value="">Select driver</option>
            {drivers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <Button variant="primary" style={{ width: '100%' }} onClick={dispatch} disabled={!bookingId || !driverId}>
          Launch Vehicle & Post Fare
        </Button>
      </BottomDrawer>
    </section>
  );
}

import { getBookingsWithGuests } from '../../lib/mockDb';
import Button from '../shared/Button';

export function LateCancellation() {
  const late = getBookingsWithGuests().filter(b =>
    b.status === 'cancelled' && b.checkIn && new Date(b.checkIn) > new Date()
  );
  return (
    <section className="screen">
      <h2>Late Cancellations</h2>
      {late.length === 0 ? (
        <p style={{ color: '#5a6c5f', marginTop: 8 }}>No late cancellations recorded.</p>
      ) : late.map(b => (
        <div key={b.id} style={{ border: '1px solid var(--mh-border)', borderRadius: 8, padding: 10, marginTop: 8 }}>
          <div style={{ fontSize: '.82rem' }}><strong>{b.guest?.fullName || 'Unknown'}</strong> — Room {b.room?.name || 'N/A'}</div>
          <div style={{ fontSize: '.75rem', color: '#d32f2f', marginTop: 4 }}>100% penalty: ${(b.totalAmount || 0).toFixed(2)}</div>
        </div>
      ))}
    </section>
  );
}

export function VisitorCapBreach() {
  const bookings = getBookingsWithGuests().filter(b => b.status === 'checked_in');
  const overLimit = bookings.filter(b => (b.visitorCount || 0) > 4);
  return (
    <section className="screen">
      <h2>Visitor Cap Monitor</h2>
      <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginTop: 8 }}>Maximum {4} visitors per booking.</p>
      {overLimit.length === 0 ? (
        <p style={{ color: '#4caf50', marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>✓ All bookings within visitor limits</p>
      ) : overLimit.map(b => (
        <div key={b.id} style={{ border: '1px solid #ff9800', borderRadius: 8, padding: 10, marginTop: 8, background: '#fff8e1' }}>
          <div style={{ fontSize: '.82rem' }}><strong>{b.guest?.fullName || 'Unknown'}</strong> — {b.visitorCount} visitors</div>
          <div style={{ fontSize: '.75rem', color: '#d32f2f' }}>Exceeds limit by {b.visitorCount - 4}</div>
        </div>
      ))}
    </section>
  );
}

export function WeddingBeo() {
  const events = getBookingsWithGuests().filter(b => b.eventType === 'wedding' || (b.visitorCount || 0) > 6);
  return (
    <section className="screen">
      <h2>Wedding BEO Run Sheets</h2>
      {events.length === 0 ? (
        <p style={{ color: '#5a6c5f', marginTop: 8 }}>No wedding events scheduled. Check Bookings → Event Block.</p>
      ) : events.map(b => (
        <div key={b.id} style={{ border: '1px solid var(--mh-border)', borderRadius: 8, padding: 10, marginTop: 8 }}>
          <div style={{ fontSize: '.82rem' }}><strong>{b.guest?.fullName || 'Unknown'}</strong></div>
          <div style={{ fontSize: '.75rem', color: '#b6964d' }}>Guests: {b.visitorCount || 'N/A'} · Status: {b.status}</div>
          <Button size="sm" variant="ghost" style={{ marginTop: 6 }}>Generate run sheet →</Button>
        </div>
      ))}
    </section>
  );
}

export function ConflictResolution() {
  const all = getBookingsWithGuests();
  const overlaps = all.filter(b => b.status === 'confirmed' || b.status === 'checked_in');
  return (
    <section className="screen">
      <h2>Conflict Resolution</h2>
      <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginTop: 8 }}>Side-by-side booking comparison for double-booking detection.</p>
      {overlaps.slice(0, 2).map(b => (
        <div key={b.id} style={{ border: '1px solid var(--mh-border)', borderRadius: 8, padding: 10, marginTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem' }}>
            <span><strong>{b.guest?.fullName || 'Unknown'}</strong></span>
            <span className={`badge badge-${b.status}`}>{b.status}</span>
          </div>
          <div style={{ fontSize: '.75rem', color: '#5a6c5f', marginTop: 4 }}>{b.room?.name} · {b.checkIn} → {b.checkOut}</div>
        </div>
      ))}
      <Button variant="secondary" style={{ marginTop: 12 }}>Check for conflicts</Button>
    </section>
  );
}

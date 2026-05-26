import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function EventBlock() {
  const [buyout, setBuyout] = useState(false);
  const [eventType, setEventType] = useState('wedding');
  const [guestCount, setGuestCount] = useState(50);
  const [venueHire, setVenueHire] = useState(500);
  const [fbPackage, setFbPackage] = useState(2000);

  const total = venueHire + (guestCount * 120) + fbPackage;
  const deposit = Math.round(total * 0.5);

  return (
    <section className="screen">
      <h2>Wedding / Event Block</h2>

      <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, cursor: 'pointer', fontSize: '.82rem' }}>
        <input type="checkbox" checked={buyout} onChange={e => setBuyout(e.target.checked)} />
        Full property buyout
      </label>

      {buyout && (
        <div style={{ border: '1px solid var(--mh-border)', borderRadius: 10, padding: 12, marginBottom: 12, background: 'rgba(182,150,77,.08)' }}>
          <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 8 }}>Visitor cap suspended for events. Max attendees set below.</p>
        </div>
      )}

      <div className="input-group">
        <label className="input-label">Event Type</label>
        <select className="input-field" value={eventType} onChange={e => setEventType(e.target.value)}>
          <option value="wedding">Wedding</option>
          <option value="corporate">Corporate</option>
          <option value="party">Private Party</option>
        </select>
      </div>

      <div className="input-group">
        <label className="input-label">Expected Attendees</label>
        <input className="input-field" type="number" value={guestCount} onChange={e => setGuestCount(Number(e.target.value))} min={1} />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <div className="input-group" style={{ flex: 1 }}>
          <label className="input-label">Venue Hire</label>
          <input className="input-field" type="number" value={venueHire} onChange={e => setVenueHire(Number(e.target.value))} />
        </div>
        <div className="input-group" style={{ flex: 1 }}>
          <label className="input-label">F&B Package</label>
          <input className="input-field" type="number" value={fbPackage} onChange={e => setFbPackage(Number(e.target.value))} />
        </div>
      </div>

      <div style={{ background: 'var(--mh-light)', borderRadius: 10, padding: 12, marginTop: 12 }}>
        <p style={{ fontSize: '.75rem', color: '#5a6c5f', marginBottom: 4 }}>Cost Breakdown</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem' }}><span>Venue hire</span><span>${venueHire}</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem' }}><span>Room nights ({guestCount}× $120)</span><span>${guestCount * 120}</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem' }}><span>F&B package</span><span>${fbPackage}</span></div>
        <hr style={{ border: 'none', borderTop: '1px solid var(--mh-border)', margin: '6px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>Total</span><span>${total}</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.78rem', color: '#5a6c5f' }}><span>Deposit required (50%)</span><span>${deposit}</span></div>
      </div>

      <Button variant="primary" style={{ width: '100%', marginTop: 12 }} onClick={() => {
        mockDb.insert('bookings', {
          guestId: 'g1', roomId: 0, checkIn: new Date().toISOString().slice(0, 10), checkOut: '',
          status: 'confirmed', nightlyRate: 0, totalAmount: total, depositPaid: deposit,
          depositPaidAt: null, isGroup: true, groupName: `${eventType} event`, eventType,
          visitorCount: guestCount, adultsPolicyAccepted: true, source: 'event', notes: `Buyout: ${buyout}`
        });
      }}>
        Create Event Booking
      </Button>
    </section>
  );
}

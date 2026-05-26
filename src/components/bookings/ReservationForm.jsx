import { useState, useMemo } from 'react';
import { useRooms } from '../../hooks/useRooms';
import { useGuests } from '../../hooks/useGuests';
import { useBookings } from '../../hooks/useBookings';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import { PACKAGE_DISCOUNTS, MAX_VISITORS } from '../../lib/constants';
import { differenceInDays, parseISO } from 'date-fns';

export default function ReservationForm() {
  const rooms = useRooms();
  const guests = useGuests();
  const allBookings = useBookings();

  const [guestName, setGuestName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [visitors, setVisitors] = useState(0);
  const [adultPolicy, setAdultPolicy] = useState(false);
  const [errors, setErrors] = useState([]);

  const guestSuggestions = useMemo(() => {
    if (!guestName || guestName.length < 2) return [];
    return guests.filter(g => g.fullName.toLowerCase().includes(guestName.toLowerCase()));
  }, [guestName, guests]);

  const selectedRoom = rooms.find(r => r.id === Number(roomId));

  const nights = (checkIn && checkOut) ? Math.max(0, differenceInDays(parseISO(checkOut), parseISO(checkIn))) : 0;
  const subtotal = selectedRoom && nights > 0 ? selectedRoom.baseRate * nights : 0;

  const discount = useMemo(() => {
    if (!nights) return 0;
    const match = [...PACKAGE_DISCOUNTS].reverse().find(d => nights >= d.minNights);
    return match ? Math.round(subtotal * match.percent / 100) : 0;
  }, [nights, subtotal]);

  const total = subtotal - discount;
  const deposit = Math.round(total * 0.5);

  const currentVisitors = allBookings.filter(b => b.status === 'checked_in').reduce((s, b) => s + (b.visitorCount || 0), 0);

  function validate() {
    const errs = [];
    if (!guestName.trim()) errs.push('Guest name is required');
    if (!roomId) errs.push('Room is required');
    if (!checkIn) errs.push('Check-in date is required');
    if (!checkOut) errs.push('Check-out date is required');
    if (checkIn && checkOut && checkOut <= checkIn) errs.push('Check-out must be after check-in');
    if (!adultPolicy) errs.push('Adults-only policy must be accepted');
    if (currentVisitors + visitors > MAX_VISITORS) errs.push(`Visitor cap exceeded (max ${MAX_VISITORS})`);
    setErrors(errs);
    return errs.length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate() || !selectedRoom) return;
    const existing = useGuests().find(g => g.fullName.toLowerCase() === guestName.trim().toLowerCase());
    let guestId = existing?.id;
    if (!guestId) {
      const newGuest = mockDb.insert('guests', { fullName: guestName.trim(), phone: '', email: '', originCity: '', passportNumber: '', dietary: '', violationFlag: false, blacklisted: false });
      guestId = newGuest.id;
    }
    mockDb.insert('bookings', {
      guestId, roomId: selectedRoom.id, checkIn, checkOut,
      status: 'confirmed', nightlyRate: selectedRoom.baseRate, totalAmount: total, depositPaid: 0,
      depositPaidAt: null, isGroup: false, visitorCount: visitors, adultsPolicyAccepted: adultPolicy, source: 'direct', notes: ''
    });
    setGuestName(''); setRoomId(''); setCheckIn(''); setCheckOut(''); setVisitors(0); setAdultPolicy(false);
  }

  return (
    <section className="screen">
      <h2>New Reservation</h2>
      <form onSubmit={submit}>
        <div className="input-group">
          <label className="input-label">Guest Name</label>
          <input className="input-field" value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Type to search..." />
          {guestSuggestions.length > 0 && (
            <div style={{ border: '1px solid var(--mh-border)', borderRadius: 8, marginTop: 2, maxHeight: 120, overflow: 'auto' }}>
              {guestSuggestions.map(g => (
                <div key={g.id} style={{ padding: '4px 8px', cursor: 'pointer', fontSize: '.8rem' }}
                  onClick={() => { setGuestName(g.fullName); }}>
                  {g.fullName} {g.originCity ? `(${g.originCity})` : ''}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="input-group">
          <label className="input-label">Room</label>
          <select className="input-field" value={roomId} onChange={e => setRoomId(e.target.value)}>
            <option value="">Select room</option>
            {rooms.filter(r => r.status === 'clean' || r.status === 'occupied').map(r => (
              <option key={r.id} value={r.id}>{r.name} — ${r.baseRate}/night ({r.status})</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Check-in</label>
            <input className="input-field" type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Check-out</label>
            <input className="input-field" type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">External Visitors (max {MAX_VISITORS})</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Button size="sm" variant="secondary" type="button" onClick={() => setVisitors(Math.max(0, visitors - 1))}>−</Button>
            <span style={{ fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{visitors}</span>
            <Button size="sm" variant="secondary" type="button" onClick={() => setVisitors(Math.min(MAX_VISITORS, visitors + 1))}>+</Button>
            <span style={{ fontSize: '.75rem', color: '#5a6c5f' }}>Currently on-site: {currentVisitors}</span>
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, cursor: 'pointer', fontSize: '.82rem' }}>
          <input type="checkbox" checked={adultPolicy} onChange={e => setAdultPolicy(e.target.checked)} />
          Adults-only policy — I confirm all guests are 12+
        </label>

        {nights > 0 && (
          <div style={{ background: 'var(--mh-light)', borderRadius: 10, padding: 10, marginBottom: 12 }}>
            <p style={{ fontSize: '.75rem', color: '#5a6c5f', marginBottom: 4 }}>Pricing</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem' }}>
              <span>${selectedRoom?.baseRate} × {nights} night{nights > 1 ? 's' : ''}</span><span>${subtotal}</span>
            </div>
            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem', color: '#1f5b39' }}>
                <span>Package discount</span><span>-${discount}</span>
              </div>
            )}
            <hr style={{ border: 'none', borderTop: '1px solid var(--mh-border)', margin: '6px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>Total</span><span>${total}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.78rem', color: '#5a6c5f' }}>
              <span>Deposit required (50%)</span><span>${deposit}</span>
            </div>
          </div>
        )}

        {errors.length > 0 && (
          <div style={{ border: '1px solid var(--color-border-danger)', borderRadius: 8, padding: 10, background: 'rgba(141,39,39,.08)', marginBottom: 12 }}>
            {errors.map((e, i) => <p key={i} style={{ fontSize: '.78rem', color: '#8d2727', margin: 0 }}>• {e}</p>)}
          </div>
        )}

        <Button variant="primary" type="submit" style={{ width: '100%' }}>Create Booking</Button>
      </form>
    </section>
  );
}

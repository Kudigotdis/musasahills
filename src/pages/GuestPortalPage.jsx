import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getBookingsWithGuests } from '../lib/mockDb';
import { DEPOSIT_PERCENT } from '../lib/constants';
import Button from '../components/shared/Button';

function DepositPortal() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('booking_id');
  const [policyAck, setPolicyAck] = useState(false);

  const booking = useMemo(() => {
    const all = getBookingsWithGuests();
    if (bookingId) return all.find(b => String(b.id) === bookingId);
    return all.find(b => b.status === 'pending' || b.status === 'confirmed');
  }, [bookingId]);

  const roomCharge = booking?.totalAmount || 300;
  const taxAmount = Math.round(roomCharge * 0.15);
  const total = roomCharge + taxAmount;
  const deposit = Math.round(total * DEPOSIT_PERCENT);

  return (
    <div className="guest-portal">
      <div className="guest-portal-card">
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <img src="/logo.png" alt="Musasa Hills" style={{ width: 56, height: 56, borderRadius: 999, border: '2px solid var(--mh-border)' }} />
          <h2 style={{ margin: '8px 0 0', fontSize: '1.1rem' }}>Complete Your Booking</h2>
          <p style={{ fontSize: '.82rem', color: '#5a6c5f' }}>Booking #{bookingId || booking?.id || 'N/A'}</p>
          {booking?.room && <p style={{ fontSize: '.78rem', color: '#5a6c5f' }}>{booking.room.name}</p>}
        </div>

        <div style={{ background: 'var(--mh-light)', borderRadius: 10, padding: 12, marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '.82rem' }}><span>Room charge</span><span>${roomCharge.toFixed(2)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '.82rem' }}><span>Taxes & fees (15%)</span><span>${taxAmount.toFixed(2)}</span></div>
          <hr style={{ border: 'none', borderTop: '1px solid var(--mh-border)', margin: '6px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '.9rem' }}><span>Total</span><span>${total.toFixed(2)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem', color: '#1f5b39' }}><span>Deposit required ({DEPOSIT_PERCENT * 100}%)</span><span>${deposit.toFixed(2)}</span></div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, cursor: 'pointer', fontSize: '.82rem' }}>
          <input type="checkbox" checked={policyAck} onChange={e => setPolicyAck(e.target.checked)} />
          I acknowledge the cancellation policy and terms of stay
        </label>

        <Button variant="primary" style={{ width: '100%', marginBottom: 8 }} disabled={!policyAck}>Pay with Card (DPO)</Button>
        <Button variant="secondary" style={{ width: '100%' }} disabled={!policyAck}>Mobile Money (EcoCash/ZIPIT)</Button>

        <p style={{ textAlign: 'center', marginTop: 16 }}>
          <Link to="/" style={{ color: 'var(--mh-green)', fontSize: '.78rem' }}>← Back to Musasa Hills</Link>
        </p>
      </div>
    </div>
  );
}

function PreArrivalForm() {
  const [dietary, setDietary] = useState('');
  const [eta, setEta] = useState('');
  const [requests, setRequests] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function submit(e) {
    e.preventDefault();
    localStorage.setItem('musasa-prearrival', JSON.stringify({ dietary, eta, requests, submittedAt: new Date().toISOString() }));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="guest-portal">
        <div className="guest-portal-card" style={{ textAlign: 'center' }}>
          <h2>Thank You!</h2>
          <p style={{ color: '#5a6c5f' }}>Your pre-arrival information has been received. See you soon!</p>
          <Link to="/" style={{ color: 'var(--mh-green)', fontWeight: 600, fontSize: '.82rem' }}>Back to Musasa Hills</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="guest-portal">
      <div className="guest-portal-card">
        <h2 style={{ margin: '0 0 4px' }}>Before You Arrive</h2>
        <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginBottom: 16 }}>Help us prepare for your stay at Musasa Hills.</p>

        <form onSubmit={submit}>
          <div className="input-group">
            <label className="input-label">Dietary Restrictions</label>
            <textarea className="input-field" rows={2} value={dietary} onChange={e => setDietary(e.target.value)} placeholder="Vegetarian, allergies, etc." />
          </div>
          <div className="input-group">
            <label className="input-label">Estimated Arrival Time</label>
            <select className="input-field" value={eta} onChange={e => setEta(e.target.value)}>
              <option value="">Select time</option>
              <option value="morning">Morning (6AM-12PM)</option>
              <option value="afternoon">Afternoon (12PM-5PM)</option>
              <option value="evening">Evening (5PM-9PM)</option>
              <option value="late">Late (After 9PM)</option>
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Special Requests</label>
            <textarea className="input-field" rows={2} value={requests} onChange={e => setRequests(e.target.value)} placeholder="Early check-in, room preferences, etc." />
          </div>
          <div className="input-group">
            <label className="input-label">Profile Photo</label>
            <input className="input-field" type="file" accept="image/*" />
          </div>
          <Button variant="primary" type="submit" style={{ width: '100%', marginBottom: 8 }}>Submit</Button>
          <div style={{ textAlign: 'center' }}>
            <a href="https://maps.google.com/?q=-20.1486,28.5722" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--mh-green)', fontSize: '.78rem' }}>📍 Get Directions</a>
          </div>
        </form>
      </div>
    </div>
  );
}

function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="guest-portal">
        <div className="guest-portal-card" style={{ textAlign: 'center' }}>
          <h2>Thank You!</h2>
          <p style={{ color: '#5a6c5f' }}>
            {rating >= 4 ? 'We\'re thrilled you enjoyed your stay! Please leave a review on Google or TripAdvisor.' : 'Your feedback has been sent to management.'}
          </p>
          <Link to="/" style={{ color: 'var(--mh-green)', fontWeight: 600, fontSize: '.82rem' }}>Back to Musasa Hills</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="guest-portal">
      <div className="guest-portal-card">
        <h2 style={{ margin: '0 0 4px' }}>How Was Your Stay?</h2>
        <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginBottom: 16 }}>We value your feedback.</p>

        <form onSubmit={submit}>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <p style={{ fontSize: '.82rem', marginBottom: 8 }}>Rating</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} type="button" onClick={() => setRating(n)}
                  style={{ fontSize: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', opacity: rating >= n ? 1 : .3, filter: rating >= n ? 'none' : 'grayscale(1)' }}>
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Comments</label>
            <textarea className="input-field" rows={3} value={comment} onChange={e => setComment(e.target.value)} placeholder="Tell us about your experience..." />
          </div>

          <Button variant="primary" type="submit" style={{ width: '100%' }} disabled={rating === 0}>Submit Feedback</Button>
        </form>
      </div>
    </div>
  );
}

function GuestProfileForm() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', passportNumber: '', originCity: '', flightNumber: '', idDocument: null });
  const [saved, setSaved] = useState(false);

  function submit(e) {
    e.preventDefault();
    localStorage.setItem('musasa-guest-profile', JSON.stringify(form));
    setSaved(true);
  }

  if (saved) {
    return (
      <div className="guest-portal">
        <div className="guest-portal-card" style={{ textAlign: 'center' }}>
          <h2>Profile Saved!</h2>
          <p style={{ color: '#5a6c5f' }}>Your information has been submitted. We look forward to hosting you.</p>
          <Link to="/" style={{ color: 'var(--mh-green)', fontWeight: 600, fontSize: '.82rem' }}>Back to Musasa Hills</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="guest-portal">
      <div className="guest-portal-card">
        <h2 style={{ margin: '0 0 4px' }}>Guest Profile</h2>
        <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginBottom: 16 }}>Tell us about yourself to speed up check-in.</p>
        <form onSubmit={submit}>
          <div className="input-group">
            <label className="input-label">Full Name *</label>
            <input className="input-field" required value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
          </div>
          <div className="input-group">
            <label className="input-label">Email *</label>
            <input className="input-field" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="input-group">
            <label className="input-label">Phone</label>
            <input className="input-field" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+2637XXXXXXXX" />
          </div>
          <div className="input-group">
            <label className="input-label">Passport / ID Number</label>
            <input className="input-field" value={form.passportNumber} onChange={e => setForm({ ...form, passportNumber: e.target.value })} />
          </div>
          <div className="input-group">
            <label className="input-label">Origin City</label>
            <input className="input-field" value={form.originCity} onChange={e => setForm({ ...form, originCity: e.target.value })} />
          </div>
          <div className="input-group">
            <label className="input-label">Flight Number (if applicable)</label>
            <input className="input-field" value={form.flightNumber} onChange={e => setForm({ ...form, flightNumber: e.target.value })} />
          </div>
          <div className="input-group">
            <label className="input-label">ID Document Upload</label>
            <input className="input-field" type="file" accept="image/*,.pdf" onChange={e => setForm({ ...form, idDocument: e.target.files[0]?.name })} />
          </div>
          <Button variant="primary" type="submit" style={{ width: '100%' }}>Save Profile</Button>
        </form>
      </div>
    </div>
  );
}

export default function GuestPortalPage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'pay';

  if (mode === 'arrival') return <PreArrivalForm />;
  if (mode === 'feedback') return <FeedbackForm />;
  if (mode === 'profile') return <GuestProfileForm />;
  return <DepositPortal />;
}

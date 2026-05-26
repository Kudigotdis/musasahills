import { useState } from 'react';
import { useTabCharges } from '../../hooks/useFinance';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function CheckoutFlow({ room, booking, onComplete }) {
  const charges = useTabCharges(booking?.id);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const total = charges.reduce((s, c) => s + c.amount, 0);
  const balance = total - (booking?.depositPaid || 0);

  if (!booking) {
    return <p>No active booking for this room.</p>;
  }

  return (
    <div>
      {step === 1 && (
        <div>
          <h4 style={{ marginBottom: 12 }}>Step 1: Final Statement</h4>
          <p><strong>Guest:</strong> {booking.guest?.fullName}</p>
          <p><strong>Room:</strong> {room.name}</p>
          <p><strong>Check-in:</strong> {booking.checkIn}</p>
          <p><strong>Check-out:</strong> {booking.checkOut}</p>
          <hr style={{ margin: '12px 0', border: 'none', borderTop: '1px solid var(--mh-border)' }} />

          {charges.map(c => (
            <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '.82rem' }}>
              <span>{c.description}</span>
              <span>${c.amount.toFixed(2)}</span>
            </div>
          ))}

          <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid var(--mh-border)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>Total</span><span>${total.toFixed(2)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem', color: '#5a6c5f' }}><span>Deposit</span><span>-${(booking.depositPaid || 0).toFixed(2)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem', color: '#1f5b39' }}><span>Balance Due</span><span>${balance.toFixed(2)}</span></div>

          <Button variant="primary" onClick={() => setStep(2)} style={{ marginTop: 16 }}>
            Proceed to Payment
          </Button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h4 style={{ marginBottom: 12 }}>Step 2: Payment Method</h4>
          {['card', 'cash', 'mobile_money', 'transfer'].map(m => (
            <label key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', cursor: 'pointer' }}>
              <input type="radio" name="payment" checked={paymentMethod === m} onChange={() => setPaymentMethod(m)} />
              <span style={{ textTransform: 'capitalize' }}>{m.replace('_', ' ')}</span>
            </label>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
            <Button variant="primary" onClick={() => {
              mockDb.update('rooms', room.id, { status: 'dirty' });
              mockDb.update('bookings', booking.id, { status: 'checked_out' });
              setStep(3);
            }}>Confirm & Complete</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h4 style={{ marginBottom: 12, color: '#1f5b39' }}>✅ Checkout Complete</h4>
          <p>Booking #{booking.id} has been checked out.</p>
          <p>Room set to dirty · Receipt ready</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
            <Button variant="primary" onClick={() => {
              window.print();
            }}>Share Receipt (Print/PDF)</Button>
            <Button variant="secondary" onClick={() => {
              window.open(`https://wa.me/?text=Thank+you+for+staying+at+Musasa+Hills+Lodge!+Final+amount:$${total.toFixed(2)}`, '_blank');
            }}>Share via WhatsApp</Button>
            {onComplete && <Button variant="ghost" onClick={onComplete}>Close</Button>}
          </div>
        </div>
      )}
    </div>
  );
}

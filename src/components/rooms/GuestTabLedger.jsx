import { useState, useReducer } from 'react';
import { useTabCharges } from '../../hooks/useFinance';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import { TAB_CATEGORIES } from '../../lib/constants';

export default function GuestTabLedger({ room }) {
  const booking = room.currentBooking;
  let charges = useTabCharges(booking?.id);
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [quickCategory, setQuickCategory] = useState(TAB_CATEGORIES[0]);
  const [quickAmount, setQuickAmount] = useState('');

  const grouped = {};
  charges.forEach(c => {
    if (!grouped[c.category]) grouped[c.category] = [];
    grouped[c.category].push(c);
  });

  const total = charges.reduce((s, c) => s + c.amount, 0);

  function postCharge() {
    if (!quickAmount || isNaN(quickAmount) || Number(quickAmount) <= 0) return;
    if (!booking) return;
    mockDb.insert('tab_charges', {
      bookingId: booking.id,
      category: quickCategory,
      description: `${quickCategory} — Quick charge`,
      amount: Number(quickAmount),
      postedBy: 'Admin',
      createdAt: new Date().toISOString().slice(0, 10)
    });
    setQuickAmount('');
    forceUpdate();
  }

  return (
    <div>
      <p style={{ marginBottom: 12 }}>Room {room.name} · {booking?.guest?.fullName}</p>

      {charges.length === 0 ? (
        <p style={{ color: '#5a6c5f', fontSize: '.82rem' }}>No charges yet.</p>
      ) : (
        Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} style={{ marginBottom: 10 }}>
            <h4 style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.05em', color: '#5a6c5f', margin: '0 0 4px' }}>{cat}</h4>
            {items.map(c => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '.82rem', borderBottom: '1px solid var(--mh-border)' }}>
                <span>{c.description}</span>
                <span>${c.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        ))
      )}

      <div style={{ borderTop: '1px solid var(--mh-border)', paddingTop: 8, marginTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '.9rem' }}>
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.8rem', color: '#5a6c5f' }}>
          <span>Deposit paid</span>
          <span>${(booking?.depositPaid || 0).toFixed(2)}</span>
        </div>
      </div>

      <h4 style={{ margin: '16px 0 8px', fontSize: '.82rem' }}>Quick Charge</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <select
          value={quickCategory}
          onChange={e => setQuickCategory(e.target.value)}
          style={{ flex: 1, minWidth: 100, border: '1px solid var(--mh-border)', borderRadius: 8, padding: '6px 8px', fontSize: '.78rem' }}
        >
          {TAB_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input
          type="number"
          placeholder="Amount"
          value={quickAmount}
          onChange={e => setQuickAmount(e.target.value)}
          style={{ width: 80, border: '1px solid var(--mh-border)', borderRadius: 8, padding: '6px 8px', fontSize: '.78rem' }}
        />
        <Button size="sm" variant="primary" onClick={postCharge}>Post</Button>
      </div>

      <div style={{ marginTop: 16 }}>
        <Button variant="danger" size="sm">Clear / Mark Paid → Checkout</Button>
      </div>
    </div>
  );
}

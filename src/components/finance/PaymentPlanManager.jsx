import { useState, useMemo } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const STORAGE_KEY = 'musasa-payment-plans';

function loadPlans() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}

function savePlans(plans) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

export default function PaymentPlanManager() {
  const bookings = useMemo(() => mockDb.findAll('bookings').filter(b => b.status !== 'cancelled' && b.status !== 'checked_out'), []);
  const guests = useMemo(() => mockDb.findAll('guests'), []);
  const [plans, setPlans] = useState(loadPlans);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ bookingId: '', installments: 3, frequency: 'weekly' });

  function createPlan(e) {
    e.preventDefault();
    const booking = bookings.find(b => b.id === form.bookingId);
    if (!booking) return;
    const installmentAmount = Math.round((booking.totalAmount - (booking.depositPaid || 0)) / form.installments);
    const plan = {
      id: Date.now(),
      bookingId: form.bookingId,
      total: booking.totalAmount - (booking.depositPaid || 0),
      installments: form.installments,
      installmentAmount,
      frequency: form.frequency,
      payments: Array(form.installments).fill(null).map((_, i) => ({
        dueDate: new Date(Date.now() + (i + 1) * (form.frequency === 'weekly' ? 7 : form.frequency === 'biweekly' ? 14 : 30) * 86400000).toISOString().slice(0, 10),
        amount: installmentAmount,
        paid: false
      })),
      createdAt: new Date().toISOString()
    };
    const updated = [...plans, plan];
    savePlans(updated);
    setPlans(updated);
    setShowForm(false);
  }

  function markPaid(planId, paymentIndex) {
    const updated = plans.map(p => {
      if (p.id !== planId) return p;
      const payments = [...p.payments];
      payments[paymentIndex] = { ...payments[paymentIndex], paid: true };
      return { ...p, payments };
    });
    savePlans(updated);
    setPlans(updated);
  }

  return (
    <section className="screen">
      <h2>Payment Plans</h2>

      {!showForm ? (
        <Button variant="primary" onClick={() => setShowForm(true)} style={{ marginBottom: 12 }}>+ New Payment Plan</Button>
      ) : (
        <form onSubmit={createPlan} style={{ background: 'var(--mh-light)', borderRadius: 8, padding: 12, marginBottom: 12 }}>
          <select className="input-field" style={{ marginBottom: 6 }} value={form.bookingId} onChange={e => setForm({ ...form, bookingId: e.target.value })}>
            <option value="">Select booking</option>
            {bookings.map(b => (
              <option key={b.id} value={b.id}>
                {guests.find(g => g.id === b.guestId)?.fullName} — ${b.totalAmount} (Deposit: ${b.depositPaid})
              </option>
            ))}
          </select>
          <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
            <input className="input-field" type="number" placeholder="Installments" style={{ width: 120 }} value={form.installments} onChange={e => setForm({ ...form, installments: parseInt(e.target.value, 10) || 1 })} />
            <select className="input-field" style={{ flex: 1 }} value={form.frequency} onChange={e => setForm({ ...form, frequency: e.target.value })}>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Button variant="primary" type="submit" disabled={!form.bookingId}>Create</Button>
            <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      {plans.length === 0 && <p style={{ color: '#5a6c5f', fontSize: '.82rem', textAlign: 'center', padding: 24 }}>No payment plans yet.</p>}

      {plans.map(plan => {
        const booking = bookings.find(b => b.id === plan.bookingId);
        const guest = booking ? guests.find(g => g.id === booking.guestId) : null;
        const paidCount = plan.payments.filter(p => p.paid).length;
        return (
          <div key={plan.id} style={{ padding: 12, marginBottom: 8, borderRadius: 8, border: '1px solid var(--mh-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontWeight: 600, fontSize: '.82rem' }}>{guest?.fullName || 'Unknown'}</span>
              <span style={{ fontSize: '.78rem', color: '#5a6c5f' }}>{paidCount}/{plan.installments} paid — ${plan.payments.reduce((a, p) => a + (p.paid ? p.amount : 0), 0)}/${plan.total}</span>
            </div>
            {plan.payments.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0', fontSize: '.78rem', borderBottom: i < plan.payments.length - 1 ? '1px solid var(--mh-border)' : 'none' }}>
                <span>#{i + 1} — Due {p.dueDate}</span>
                <span style={{ fontWeight: 600 }}>${p.amount}</span>
                {p.paid ? (
                  <span style={{ color: 'var(--mh-green)' }}>✓ Paid</span>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => markPaid(plan.id, i)}>Mark Paid</Button>
                )}
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}

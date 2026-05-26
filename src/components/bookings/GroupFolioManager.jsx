import { useState } from 'react';
import { mockDb, getBookingsWithGuests } from '../../lib/mockDb';
import Button from '../shared/Button';
import AlertBox from '../shared/AlertBox';

export default function GroupFolioManager() {
  const allBookings = getBookingsWithGuests();
  const groups = allBookings.filter(b => b.isGroup);
  const [selectedGroup, setSelectedGroup] = useState(null);

  if (groups.length === 0) {
    return (
      <section className="screen">
        <h2>Group Booking Folios</h2>
        <AlertBox type="info" title="No Groups">No group bookings found. Create a group booking with Event Block to use this feature.</AlertBox>
      </section>
    );
  }

  if (selectedGroup) {
    const group = allBookings.find(b => b.id === selectedGroup);
    if (!group) return null;
    const allCharges = mockDb.findWhere('tab_charges', c => c.bookingId === group.id);
    const totalCharged = allCharges.reduce((s, c) => s + c.amount, 0);
    const balance = totalCharged - group.depositPaid;

    return (
      <section className="screen">
        <Button size="sm" variant="ghost" style={{ marginBottom: 8 }} onClick={() => setSelectedGroup(null)}>← Back to Groups</Button>
        <h2>{group.groupName || 'Group Booking'}</h2>
        <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginBottom: 8 }}>
          {group.guest?.fullName || 'Unknown'} · {group.checkIn} → {group.checkOut} · {group.totalAmount ? `$${group.totalAmount}` : 'TBD'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          <div className="kpi-card"><span className="kpi-label">Total Charged</span><span className="kpi-value">${totalCharged}</span></div>
          <div className="kpi-card"><span className="kpi-label">Deposit Paid</span><span className="kpi-value">${group.depositPaid}</span></div>
          <div className="kpi-card"><span className="kpi-label">Balance</span><span className="kpi-value" style={{ color: balance > 0 ? '#8d2727' : '#2a5d3a' }}>${balance}</span></div>
        </div>

        <h3 style={{ fontSize: '.82rem', margin: '0 0 6px', color: '#5a6c5f' }}>Charges</h3>
        {allCharges.length === 0 && <p style={{ fontSize: '.82rem', color: '#999' }}>No charges posted yet.</p>}
        {allCharges.map(c => (
          <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
            <span>{c.description} <span style={{ color: '#5a6c5f', fontSize: '.72rem' }}>({c.category})</span></span>
            <span style={{ fontWeight: 600 }}>${c.amount}</span>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section className="screen">
      <h2>Group Booking Folios</h2>
      {groups.map(g => (
        <div key={g.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--mh-border)' }}>
          <div style={{ fontSize: '.82rem' }}>
            <strong>{g.groupName || 'Unnamed Group'}</strong>
            <div style={{ color: '#5a6c5f', fontSize: '.72rem' }}>
              {g.guest?.fullName || 'Unknown'} · {g.checkIn} → {g.checkOut} · ${g.totalAmount || 0}
            </div>
          </div>
          <Button size="sm" variant="secondary" onClick={() => setSelectedGroup(g.id)}>View Folio</Button>
        </div>
      ))}
    </section>
  );
}

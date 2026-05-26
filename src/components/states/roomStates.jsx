import { useState } from 'react';
import { mockDb, getBookingsWithGuests } from '../../lib/mockDb';
import { RoomList, GuestTabLedger, CheckoutFlow, HousekeepingDashboard, MaintenanceLogger, NoShowProcessor, RoomMoveModal } from '../rooms';
import Button from '../shared/Button';

export function RoomListWrapper() {
  return <RoomList />;
}

export function RoomsActionBar() {
  const [showMaint, setShowMaint] = useState(false);
  const [showNoShow, setShowNoShow] = useState(false);
  const [showMove, setShowMove] = useState(false);
  const occupied = mockDb.findById('rooms', 1);
  const booking = getBookingsWithGuests().find(b => b.roomId === 1 && b.status === 'checked_in');

  return (
    <section className="screen">
      <h2>Rooms — Actions</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        <Button variant="primary" onClick={() => setShowMaint(true)}>Log Maintenance</Button>
        <Button variant="danger" onClick={() => setShowNoShow(true)}>No-Show Processor</Button>
        <Button variant="secondary" onClick={() => setShowMove(true)}>Move Guest Room</Button>
      </div>
      <MaintenanceLogger isOpen={showMaint} onClose={() => setShowMaint(false)} />
      <NoShowProcessor isOpen={showNoShow} onClose={() => setShowNoShow(false)} />
      <RoomMoveModal isOpen={showMove} onClose={() => setShowMove(false)} currentRoom={occupied} booking={booking} />
    </section>
  );
}

export function GuestTabLedgerWrapper() {
  const bookings = getBookingsWithGuests().filter(b => b.status === 'checked_in');
  const [selected] = bookings;
  if (!selected) return <section className="screen"><h2>Guest Tab Ledger — No checked-in guests</h2></section>;
  return <GuestTabLedger room={{ ...selected.room, currentBooking: selected }} />;
}

export function CheckoutBillingWrapper() {
  const bookings = getBookingsWithGuests().filter(b => b.status === 'checked_in');
  const [selected] = bookings;
  if (!selected) return <section className="screen"><h2>Checkout & Billing — No checkouts pending</h2></section>;
  return <CheckoutFlow room={selected.room} booking={selected} />;
}

export function HousekeepingDashboardWrapper() {
  return <HousekeepingDashboard />;
}

export function ValidationErrors() {
  return (
    <section className="screen">
      <h2>Validation Errors</h2>
      <div style={{ border: '1px solid #d32f2f', borderRadius: 8, padding: 12, background: '#fff5f5', marginTop: 12 }}>
        <p><strong>Please fix the following before submitting:</strong></p>
        <ul style={{ marginTop: 6, paddingLeft: 16, fontSize: '.82rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <li style={{ color: '#d32f2f' }}>✗ Guest name is required</li>
          <li style={{ color: '#d32f2f' }}>✗ Check-out must be after check-in</li>
          <li style={{ color: '#d32f2f' }}>✗ Adults-only policy must be accepted</li>
          <li style={{ color: '#d32f2f' }}>✗ Maximum 4 visitors allowed</li>
        </ul>
      </div>
      <Button variant="primary" style={{ marginTop: 12 }}>Re-validate</Button>
    </section>
  );
}

export function PolicyRejection() {
  const [checked, setChecked] = useState([]);
  const policies = [
    'Arrived with child under 12',
    'Arrived with pet (no prior approval)',
    'Non-refundable rate — early departure forfeits full stay',
    'Unverified payment method'
  ];
  return (
    <section className="screen">
      <h2>Policy Rejection</h2>
      <div style={{ border: '1px solid #ff9800', borderRadius: 8, padding: 12, background: '#fff8e1', marginTop: 12 }}>
        <p><strong>Policy Violation Detected</strong></p>
        <p style={{ marginTop: 6, fontSize: '.82rem' }}>This booking cannot proceed. Acknowledge each policy to override:</p>
        {policies.map((p, i) => (
          <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: '.82rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={checked.includes(i)} onChange={() => setChecked(c => c.includes(i) ? c.filter(x => x !== i) : [...c, i])} />
            {p}
          </label>
        ))}
        <Button variant="primary" style={{ marginTop: 12 }} disabled={checked.length < policies.length}>
          Override all policies
        </Button>
      </div>
    </section>
  );
}

export function FloorGuardrail() {
  const rooms = mockDb.findAll('rooms');
  return (
    <section className="screen">
      <h2>Floor Rate Guardrail</h2>
      <p style={{ fontSize: '.82rem', color: '#5a6c5f', marginTop: 8 }}>Minimum floor rate: ${75}/night</p>
      {rooms.filter(r => (r.baseRate || 0) < 75).length === 0 ? (
        <p style={{ color: '#4caf50', marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>✓ All rooms at or above floor rate</p>
      ) : rooms.filter(r => (r.baseRate || 0) < 75).map(r => (
        <div key={r.id} style={{ border: '1px solid #ff9800', borderRadius: 8, padding: 10, marginTop: 8, background: '#fff8e1' }}>
          <div style={{ fontSize: '.82rem' }}><strong>{r.name}</strong> — ${r.baseRate}/night</div>
          <div style={{ fontSize: '.75rem', color: '#d32f2f' }}>Adjusted to floor rate: ${75}</div>
        </div>
      ))}
    </section>
  );
}

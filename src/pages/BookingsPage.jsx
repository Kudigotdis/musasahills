import { useState } from 'react';
import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';
import { WaitlistManager, GroupFolioManager } from '../components/bookings';

const SECTIONS = [
  { key: 'waitlist', label: 'Waitlist Manager', component: WaitlistManager },
  { key: 'groups', label: 'Group Booking Folios', component: GroupFolioManager }
];

export default function BookingsPage() {
  const [activeSection, setActiveSection] = useState(null);

  if (activeSection) {
    const section = SECTIONS.find(s => s.key === activeSection);
    if (section) {
      const Component = section.component;
      return (
        <div>
          <button className="btn btn-sm btn-ghost" style={{ marginBottom: 8 }} onClick={() => setActiveSection(null)}>← Back to Bookings</button>
          <Component />
        </div>
      );
    }
  }

  return (
    <div>
      <StateGrid title="Bookings" note="Reservation and policy states" states={stateGroups.bookings} basePath="/bookings" />
      <div style={{ marginTop: 16 }}>
        <h3 style={{ fontSize: '.82rem', margin: '0 0 8px', color: '#5a6c5f', textTransform: 'uppercase', letterSpacing: '.05em' }}>Additional Tools</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
          {SECTIONS.map(s => (
            <button key={s.key} className="btn btn-md btn-secondary" onClick={() => setActiveSection(s.key)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

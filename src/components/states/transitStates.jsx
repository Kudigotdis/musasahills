import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export function BottomDrawerPicker() {
  const staff = mockDb.findAll('staff');
  const [open, setOpen] = useState(false);
  return (
    <section className="screen">
      <h2>Driver Selector</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8, marginBottom: 12, fontSize: '.82rem' }}>Used by DispatchPanel for driver/booking assignment.</p>
      <Button variant="primary" onClick={() => setOpen(true)}>Select Driver</Button>
      {open && (
        <div className="bottom-drawer" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000, background: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16, boxShadow: '0 -4px 24px rgba(0,0,0,.12)' }}>
          <h3 style={{ margin: '0 0 12px' }}>Select Driver</h3>
          {staff.filter(s => s.role === 'driver').map(s => (
            <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--mh-border)', cursor: 'pointer' }}
              onClick={() => { setOpen(false); }}>
              <span>{s.name}</span>
              <span style={{ color: '#5a6c5f' }}>→</span>
            </div>
          ))}
          <button style={{ marginTop: 12, width: '100%', padding: 10, border: 'none', background: 'var(--mh-green)', color: '#fff', borderRadius: 8, cursor: 'pointer' }}
            onClick={() => setOpen(false)}>Close</button>
        </div>
      )}
    </section>
  );
}

export function DriverView() {
  const trips = mockDb.findAll('transit_trips');
  return (
    <section className="screen">
      <h2>My Trips</h2>
      {trips.map(t => (
        <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
          <div>
            <span style={{ fontWeight: 600 }}>Trip {t.id}</span>
            <span style={{ color: '#5a6c5f', marginLeft: 8 }}>Zone {t.zoneId}</span>
          </div>
          <span className={`badge badge-${t.status}`}>{t.status}</span>
        </div>
      ))}
    </section>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDb } from '../../lib/mockDb';
import { useAuth } from '../../auth/AuthContext';
import Button from '../shared/Button';

export function MaintenanceTicket() {
  const tickets = mockDb.findAll('maintenance_tickets');
  return (
    <section className="screen">
      <h2>Maintenance Tickets</h2>
      {tickets.map(t => (
        <div key={t.id} style={{ padding: 8, border: '1px solid var(--color-border-tertiary)', borderRadius: 6, marginTop: 6 }}>
          <p><strong>{t.description}</strong></p>
          <p>Severity: {t.severity} · Status: {t.status}</p>
          <Button size="sm" variant="ghost" onClick={() => mockDb.update('maintenance_tickets', t.id, { status: 'resolved' })}>Resolve</Button>
        </div>
      ))}
    </section>
  );
}

export function StaffLogin() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const { loginWithPin } = useAuth();
  const navigate = useNavigate();
  function handleSubmit() {
    const result = loginWithPin(pin);
    if (result.ok) navigate('/staff');
    else setError(result.message);
  }
  return (
    <section className="screen">
      <h2>Staff Access</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8, fontSize: '.82rem' }}>Enter staff password to access the management dashboard.</p>
      <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <input type="password" maxLength={4} value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          style={{ width: 100, padding: 8, border: '1px solid var(--mh-border)', borderRadius: 6, fontSize: '1.2rem', textAlign: 'center', letterSpacing: 8 }} />
        <Button variant="primary" onClick={handleSubmit}>Go</Button>
      </div>
      {error && <p style={{ color: '#8d2727', fontSize: '.78rem', marginTop: 6 }}>{error}</p>}
    </section>
  );
}

export function CleanerView() {
  const tasks = mockDb.findAll('housekeeping_tasks');
  return (
    <section className="screen">
      <h2>My Tasks</h2>
      {tasks.map(t => (
        <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
          <input type="checkbox" />
          <span>{t.taskType} — Room {t.roomId}</span>
          <span style={{ marginLeft: 'auto', color: '#5a6c5f' }}>{t.status}</span>
        </div>
      ))}
    </section>
  );
}

export function UtilityLog() {
  const logs = mockDb.findAll('utility_log');
  return (
    <section className="screen">
      <h2>Utility Log</h2>
      {logs.map(log => (
        <div key={log.id} style={{ padding: 6, borderBottom: '1px solid var(--color-border-tertiary)' }}>
          Fuel: {log.generatorFuelPercent}% · Run: {log.generatorRunHours}h · Water: {log.waterStorageLitres}L
        </div>
      ))}
    </section>
  );
}

import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function BackupManager() {
  const [backups, setBackups] = useState(() => JSON.parse(localStorage.getItem('musasa-backups') || '[]'));
  const [msg, setMsg] = useState('');

  function createBackup() {
    const snapshot = {};
    ['rooms', 'guests', 'bookings', 'tab_charges', 'staff', 'stock_items', 'transit_trips', 'gate_log', 'maintenance_tickets', 'housekeeping_tasks', 'feed_posts', 'gallery_images', 'notifications', 'staff_shifts', 'linen_inventory', 'lost_and_found', 'price_rules', 'local_recommendations', 'spare_parts', 'audit_trail', 'utility_log'].forEach(t => {
      snapshot[t] = mockDb.findAll(t);
    });
    const entry = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      tables: Object.keys(snapshot).length,
      data: snapshot
    };
    const updated = [...backups, entry];
    localStorage.setItem('musasa-backups', JSON.stringify(updated));
    setBackups(updated);
    setMsg('Backup created successfully!');
    setTimeout(() => setMsg(''), 3000);
  }

  function restore(id) {
    if (!confirm('Restore this backup? Current data will be replaced.')) return;
    const entry = backups.find(b => b.id === id);
    if (!entry) return;
    Object.entries(entry.data).forEach(([table, records]) => {
      const t = mockDb.findAll(table);
      t.length = 0;
      records.forEach(r => t.push({ ...r }));
    });
    setMsg(`Backup from ${new Date(entry.createdAt).toLocaleDateString()} restored!`);
    setTimeout(() => setMsg(''), 3000);
  }

  function remove(id) {
    const updated = backups.filter(b => b.id !== id);
    localStorage.setItem('musasa-backups', JSON.stringify(updated));
    setBackups(updated);
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <Button size="sm" variant="primary" onClick={createBackup}>Create Backup Now</Button>
        {msg && <span style={{ fontSize: '.78rem', color: '#2a5d3a', fontWeight: 600 }}>{msg}</span>}
      </div>
      {backups.length === 0 && <p style={{ fontSize: '.82rem', color: '#5a6c5f', margin: 0 }}>No backups yet.</p>}
      {backups.slice().reverse().map(b => (
        <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0', fontSize: '.78rem', borderBottom: '1px solid var(--mh-border)' }}>
          <span>{new Date(b.createdAt).toLocaleString()} — {b.tables} tables</span>
          <div style={{ display: 'flex', gap: 4 }}>
            <Button size="sm" variant="warning" onClick={() => restore(b.id)}>Restore</Button>
            <Button size="sm" variant="ghost" onClick={() => remove(b.id)}>Delete</Button>
          </div>
        </div>
      ))}
    </div>
  );
}

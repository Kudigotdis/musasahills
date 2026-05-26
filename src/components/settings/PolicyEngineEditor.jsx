import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';
import { DEPOSIT_PERCENT } from '../../lib/constants';
import Button from '../shared/Button';

export default function PolicyEngineEditor() {
  const [depositPct, setDepositPct] = useState(() => {
    return parseInt(localStorage.getItem('musasa-deposit-percent') || String(Math.round(DEPOSIT_PERCENT * 100)), 10);
  });
  const [cancellationRules, setCancellationRules] = useState(() => {
    try { return JSON.parse(localStorage.getItem('musasa-cancellation-rules') || '[]'); } catch { return []; }
  });
  const [newRule, setNewRule] = useState({ label: '', beforeDays: 7, refundPct: 100 });

  function saveDeposit(val) {
    const pct = Math.max(0, Math.min(100, val));
    setDepositPct(pct);
    localStorage.setItem('musasa-deposit-percent', String(pct));
  }

  function addRule(e) {
    e.preventDefault();
    if (!newRule.label.trim()) return;
    const rule = { id: Date.now(), ...newRule, beforeDays: parseInt(newRule.beforeDays, 10), refundPct: parseInt(newRule.refundPct, 10) };
    const updated = [...cancellationRules, rule];
    setCancellationRules(updated);
    localStorage.setItem('musasa-cancellation-rules', JSON.stringify(updated));
    setNewRule({ label: '', beforeDays: 7, refundPct: 100 });
  }

  function removeRule(id) {
    const updated = cancellationRules.filter(r => r.id !== id);
    setCancellationRules(updated);
    localStorage.setItem('musasa-cancellation-rules', JSON.stringify(updated));
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <p style={{ fontSize: '.82rem', marginBottom: 4 }}>Default deposit required: <strong>{depositPct}%</strong></p>
        <input type="range" min={0} max={100} value={depositPct} onChange={e => saveDeposit(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.68rem', color: '#5a6c5f' }}>
          <span>0% (No deposit)</span>
          <span>50%</span>
          <span>100% (Full payment)</span>
        </div>
      </div>

      <p style={{ fontSize: '.82rem', fontWeight: 600, marginBottom: 6 }}>Cancellation refund tiers</p>

      <form onSubmit={addRule} style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}>
        <input className="input-field" placeholder="Label (e.g. 7+ days)" style={{ flex: '1 1 120px' }} value={newRule.label} onChange={e => setNewRule({ ...newRule, label: e.target.value })} />
        <input className="input-field" type="number" placeholder="Days before" style={{ width: 90 }} value={newRule.beforeDays} onChange={e => setNewRule({ ...newRule, beforeDays: e.target.value })} />
        <input className="input-field" type="number" placeholder="Refund %" style={{ width: 90 }} value={newRule.refundPct} onChange={e => setNewRule({ ...newRule, refundPct: e.target.value })} />
        <Button variant="primary" type="submit" size="sm">Add</Button>
      </form>

      {cancellationRules.map(r => (
        <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 8px', marginBottom: 4, background: 'var(--mh-light)', borderRadius: 6, fontSize: '.78rem' }}>
          <span><strong>{r.label}</strong> — {r.beforeDays}d before → {r.refundPct}% refund</span>
          <Button size="sm" variant="ghost" onClick={() => removeRule(r.id)}>×</Button>
        </div>
      ))}
    </div>
  );
}

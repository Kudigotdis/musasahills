import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const RULE_TYPES = [
  { value: 'weekend', label: 'Weekend surcharge' },
  { value: 'last_minute', label: 'Last minute discount' },
  { value: 'seasonal', label: 'Seasonal multiplier' },
  { value: 'long_stay', label: 'Long stay discount' },
  { value: 'early_bird', label: 'Early bird discount' }
];

export default function PricingRulesEditor() {
  const [rules, setRules] = useState(() => mockDb.findAll('price_rules'));
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  function refresh() {
    setRules(mockDb.findAll('price_rules'));
    forceUpdate();
  }

  function toggle(id) {
    const r = mockDb.findById('price_rules', id);
    if (!r) return;
    mockDb.update('price_rules', id, { isActive: !r.isActive });
    refresh();
  }

  function remove(id) {
    mockDb.delete('price_rules', id);
    refresh();
  }

  function add() {
    mockDb.insert('price_rules', {
      ruleType: 'weekend',
      conditionValue: 0,
      multiplier: 1.0,
      label: 'New rule',
      isActive: true
    });
    refresh();
  }

  function update(id, field, value) {
    mockDb.update('price_rules', id, { [field]: value });
    refresh();
  }

  return (
    <div>
      {rules.map(r => (
        <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem', opacity: r.isActive ? 1 : 0.5 }}>
          <select className="input-field" style={{ width: 130 }} value={r.ruleType} onChange={e => update(r.id, 'ruleType', e.target.value)}>
            {RULE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          <input className="input-field" style={{ width: 60 }} value={r.label} onChange={e => update(r.id, 'label', e.target.value)} />
          <span style={{ fontSize: '.75rem' }}>×</span>
          <input className="input-field" style={{ width: 70 }} type="number" step="0.1" value={r.multiplier} onChange={e => update(r.id, 'multiplier', Number(e.target.value))} />
          <Button size="sm" variant={r.isActive ? 'secondary' : 'primary'} onClick={() => toggle(r.id)}>{r.isActive ? 'Disable' : 'Enable'}</Button>
          <Button size="sm" variant="danger" onClick={() => remove(r.id)}>×</Button>
        </div>
      ))}
      <Button size="sm" variant="primary" style={{ marginTop: 6 }} onClick={add}>+ Add Rule</Button>
    </div>
  );
}

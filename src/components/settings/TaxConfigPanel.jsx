import { useState } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function TaxConfigPanel() {
  const [taxRate, setTaxRate] = useState(() => {
    const existing = mockDb.findWhere('price_rules', r => r.ruleType === 'tax');
    return existing.length > 0 ? existing[0].multiplier * 100 : 15;
  });
  const [saved, setSaved] = useState(false);

  function save() {
    const existing = mockDb.findWhere('price_rules', r => r.ruleType === 'tax');
    if (existing.length > 0) {
      mockDb.update('price_rules', existing[0].id, { multiplier: taxRate / 100, label: `VAT ${taxRate}%` });
    } else {
      mockDb.insert('price_rules', { ruleType: 'tax', conditionValue: 0, multiplier: taxRate / 100, label: `VAT ${taxRate}%`, isActive: true });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: '.82rem' }}>VAT / Sales Tax Rate:</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <input className="input-field" style={{ width: 80 }} type="number" min={0} max={100} value={taxRate} onChange={e => setTaxRate(Number(e.target.value))} />
          <span style={{ fontSize: '.82rem' }}>%</span>
        </div>
        <Button size="sm" variant="primary" onClick={save}>{saved ? 'Saved!' : 'Save'}</Button>
      </div>
      <p style={{ fontSize: '.75rem', color: '#5a6c5f', margin: 0 }}>Applied to all accommodation and charges. Current mock rate: {taxRate}%.</p>
    </div>
  );
}

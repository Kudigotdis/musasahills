import { useState } from 'react';
import Button from '../shared/Button';

export default function WhatsAppConfigPanel() {
  const [number, setNumber] = useState(() => localStorage.getItem('musasa-whatsapp') || '+2637XXXXXXXX');
  const [testMsg, setTestMsg] = useState('');

  function save() {
    localStorage.setItem('musasa-whatsapp', number);
    setTestMsg('Saved!');
    setTimeout(() => setTestMsg(''), 2000);
  }

  function test() {
    const url = `https://wa.me/${number.replace(/[^0-9]/g, '')}?text=Hello%20from%20Musasa%20Hills%20Lodge%20—%20this%20is%20a%20test%20message.`;
    window.open(url, '_blank');
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <input className="input-field" style={{ width: 200 }} value={number} onChange={e => setNumber(e.target.value)} placeholder="+2637XXXXXXXX" />
        <Button size="sm" variant="primary" onClick={save}>{testMsg || 'Save'}</Button>
        <Button size="sm" variant="secondary" onClick={test}>Test</Button>
      </div>
      <p style={{ fontSize: '.75rem', color: '#5a6c5f', margin: 0 }}>Used for WhatsApp share links on receipts, notifications, and guest communications.</p>
    </div>
  );
}

import { useState } from 'react';
import Button from '../shared/Button';
import AlertBox from '../shared/AlertBox';

export default function ChannelManagerConfig() {
  const [bookingKey, setBookingKey] = useState(() => localStorage.getItem('musasa-ota-booking') || '');
  const [expediaKey, setExpediaKey] = useState(() => localStorage.getItem('musasa-ota-expedia') || '');
  const [testResult, setTestResult] = useState('');

  function save() {
    localStorage.setItem('musasa-ota-booking', bookingKey);
    localStorage.setItem('musasa-ota-expedia', expediaKey);
    setTestResult('API keys saved.');
    setTimeout(() => setTestResult(''), 2000);
  }

  function testConnection() {
    if (!bookingKey && !expediaKey) {
      setTestResult('No API keys configured. Please enter at least one key.');
      return;
    }
    setTestResult('Test connection: SKIPPED (mock mode — real OTA integration is future). Keys saved successfully.');
  }

  return (
    <div>
      <AlertBox type="info" title="OTA Integration">
        Actual Booking.com / Expedia API integration is a future feature. Keys entered here are stored locally for when the integration is built.
      </AlertBox>
      <div style={{ marginBottom: 6 }}>
        <label className="input-label">Booking.com API Key</label>
        <input className="input-field" style={{ width: '100%' }} type="password" value={bookingKey} onChange={e => setBookingKey(e.target.value)} placeholder="Enter API key" />
      </div>
      <div style={{ marginBottom: 6 }}>
        <label className="input-label">Expedia API Key</label>
        <input className="input-field" style={{ width: '100%' }} type="password" value={expediaKey} onChange={e => setExpediaKey(e.target.value)} placeholder="Enter API key" />
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <Button size="sm" variant="primary" onClick={save}>Save Keys</Button>
        <Button size="sm" variant="secondary" onClick={testConnection}>Test Connection</Button>
        {testResult && <span style={{ fontSize: '.78rem', color: '#5a6c5f' }}>{testResult}</span>}
      </div>
    </div>
  );
}

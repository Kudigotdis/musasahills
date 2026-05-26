import { useNightAuditData, useRevenueProjections } from '../../hooks/useRevenue';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function NightAudit() {
  const data = useNightAuditData();
  const projection = useRevenueProjections();

  function exportZReport() {
    const report = [
      '=== MUSASA HILLS LODGE — Z-REPORT ===',
      `Date: ${new Date().toLocaleDateString()}`,
      `Total Revenue: $${data.total.toLocaleString()}`,
      `Total Transactions: ${data.count}`,
      '',
      'By Category:',
      ...Object.entries(data.byCategory).map(([cat, amt]) => `  ${cat}: $${amt.toLocaleString()}`),
      '',
      `Pending Deposits: $${projection.totalDeposits.toLocaleString()}`,
      '=== END REPORT ==='
    ].join('\n');
    const blob = new Blob([report], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `zreport-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(blob);
  }

  return (
    <section className="screen">
      <h2>Night Audit / Z-Report</h2>

      <div style={{ background: 'var(--mh-light)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '.75rem', color: '#5a6c5f', marginBottom: 8 }}>Summary</p>
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Total revenue</span><span style={{ fontWeight: 700 }}>${data.total.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Transactions</span><span style={{ fontWeight: 700 }}>{data.count}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Active bookings</span><span style={{ fontWeight: 700 }}>{projection.count}</span>
          </div>
        </div>
      </div>

      {Object.keys(data.byCategory).length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontWeight: 600, fontSize: '.82rem', marginBottom: 6 }}>Revenue by Category</p>
          {Object.entries(data.byCategory).map(([cat, amt]) => (
            <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '.8rem' }}>
              <span style={{ textTransform: 'capitalize' }}>{cat}</span>
              <span>${amt.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button variant="primary" onClick={() => {
          mockDb.insert('audit_trail', {
            staffId: 's1', action: 'night_audit.locked', entity: 'revenue', entityId: 'day',
            metadata: { total: data.total, count: data.count, byCategory: data.byCategory },
            createdAt: new Date().toISOString()
          });
        }}>Lock Day</Button>
        <Button variant="secondary" onClick={exportZReport}>Export Z-Report</Button>
      </div>
    </section>
  );
}

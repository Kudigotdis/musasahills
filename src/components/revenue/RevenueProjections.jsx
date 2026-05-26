import { useRevenueProjections, useNightAuditData } from '../../hooks/useRevenue';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

export default function RevenueProjections() {
  const projections = useRevenueProjections();
  const auditData = useNightAuditData();

  return (
    <section className="screen">
      <h2>Revenue Dashboard</h2>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Guaranteed Revenue</span>
          <span className="kpi-value">${projections.totalGuaranteed.toLocaleString()}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total Deposits</span>
          <span className="kpi-value">${projections.totalDeposits.toLocaleString()}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Confirmed Bookings</span>
          <span className="kpi-value">{projections.count}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Today's Charges</span>
          <span className="kpi-value">${auditData.total.toLocaleString()}</span>
        </div>
      </div>

      <h3 style={{ fontSize: '.85rem', margin: '16px 0 8px' }}>Today's Revenue by Category</h3>
      {Object.keys(auditData.byCategory).length === 0 ? (
        <p style={{ fontSize: '.78rem', color: '#5a6c5f' }}>No charges recorded today.</p>
      ) : (
        <div style={{ display: 'grid', gap: 4 }}>
          {Object.entries(auditData.byCategory).map(([cat, amount]) => (
            <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: '.82rem', borderBottom: '1px solid var(--mh-border)' }}>
              <span style={{ textTransform: 'capitalize' }}>{cat}</span>
              <span>${amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}

      <Button variant="primary" style={{ marginTop: 16 }} onClick={() => {
        mockDb.insert('audit_trail', {
          staffId: 's1', action: 'revenue.midnight_audit', entity: 'revenue', entityId: 'all',
          metadata: { totalGuaranteed: projections.totalGuaranteed, totalDeposits: projections.totalDeposits, count: projections.count },
          createdAt: new Date().toISOString()
        });
      }}>
        Run Midnight Audit
      </Button>
    </section>
  );
}

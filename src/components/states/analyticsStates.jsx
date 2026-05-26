import { mockDb } from '../../lib/mockDb';

export function OccupancyTrends() {
  const rooms = mockDb.findAll('rooms');
  const total = rooms.length || 1;
  const occupied = rooms.filter(r => r.status === 'occupied').length;
  const pct = Math.round(occupied / total * 100);

  const dayData = [
    { day: 'Sun', pct: Math.max(0, pct - 12) },
    { day: 'Mon', pct: Math.max(0, pct - 8) },
    { day: 'Tue', pct: Math.max(0, pct - 18) },
    { day: 'Wed', pct: Math.max(0, pct - 5) },
    { day: 'Thu', pct: Math.min(100, pct + 10) },
    { day: 'Fri', pct: Math.min(100, pct + 18) },
    { day: 'Sat', pct: Math.min(100, pct + 24) }
  ];

  return (
    <section className="screen">
      <h2>Occupancy Trends</h2>
      <div className="analytics-section">
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {dayData.map(d => (
            <div key={d.day} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: '.65rem', color: '#5a6c5f', marginBottom: 4 }}>{d.day}</div>
              <div style={{ height: `${d.pct * 0.7 + 8}px`, background: 'var(--mh-green)', borderRadius: '4px 4px 0 0', minHeight: 8, opacity: .7 }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.78rem', color: '#5a6c5f' }}>
          <span>Avg occupancy: {pct}%</span>
          <span>Today: {occupied}/{total} rooms</span>
        </div>
      </div>
    </section>
  );
}

export function RevenueBreakdown() {
  return (
    <section className="screen">
      <h2>Revenue Breakdown</h2>
      <div className="analytics-section">
        <div className="dept-row">
          <div className="dept-header"><span className="dept-name">Accommodation</span><span className="dept-pct">65%</span></div>
          <div className="dept-bar"><div className="dept-fill" style={{ width: '65%', background: '#1f5b39' }} /></div>
        </div>
        <div className="dept-row">
          <div className="dept-header"><span className="dept-name">Food & Beverage</span><span className="dept-pct">20%</span></div>
          <div className="dept-bar"><div className="dept-fill" style={{ width: '20%', background: '#b6964d' }} /></div>
        </div>
        <div className="dept-row">
          <div className="dept-header"><span className="dept-name">Transport</span><span className="dept-pct">10%</span></div>
          <div className="dept-bar"><div className="dept-fill" style={{ width: '10%', background: '#2c6e9c' }} /></div>
        </div>
        <div className="dept-row">
          <div className="dept-header"><span className="dept-name">Activities</span><span className="dept-pct">5%</span></div>
          <div className="dept-bar"><div className="dept-fill" style={{ width: '5%', background: '#7b4f9c' }} /></div>
        </div>
      </div>
    </section>
  );
}

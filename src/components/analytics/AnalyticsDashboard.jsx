import { useMemo } from 'react';
import { useRooms } from '../../hooks/useRooms';
import { useBookings } from '../../hooks/useBookings';
import { useRevenueProjections } from '../../hooks/useRevenue';
import { useStaff } from '../../hooks/useStaff';
import { useStockItems } from '../../hooks/useStock';
import Icon from '../shared/Icon';

function StatCard({ icon, label, value, sub, color }) {
  return (
    <div className="stat-card" style={{ borderTop: `3px solid ${color || 'var(--mh-green)'}` }}>
      <div className="stat-card-header">
        <Icon name={icon} size={18} style={{ color: color || 'var(--mh-green)' }} />
        <span className="stat-label">{label}</span>
      </div>
      <span className="stat-value">{value}</span>
      {sub && <span className="stat-sub">{sub}</span>}
    </div>
  );
}

function OccupancyChart() {
  const rooms = useRooms();
  const occupancy = useMemo(() => {
    const total = rooms.length;
    const occupied = rooms.filter(r => r.status === 'occupied').length;
    const dirty = rooms.filter(r => r.status === 'dirty').length;
    const maintenance = rooms.filter(r => r.status === 'maintenance').length;
    const clean = rooms.filter(r => r.status === 'clean').length;
    const pct = total ? Math.round((occupied / total) * 100) : 0;
    return { total, occupied, dirty, maintenance, clean, pct };
  }, [rooms]);

  return (
    <div className="analytics-section">
      <h4 style={{ margin: '0 0 12px' }}>Room Occupancy</h4>
      <div className="occupancy-bar">
        <div className="occupancy-fill" style={{ width: `${occupancy.pct}%` }} />
      </div>
      <div className="occupancy-stats">
        <span>{occupancy.pct}% occupied</span>
        <span>{occupancy.occupied}/{occupancy.total} rooms</span>
      </div>
      <div className="occupancy-legend">
        {[
          { label: 'Occupied', count: occupancy.occupied, color: '#1f5b39' },
          { label: 'Clean', count: occupancy.clean, color: '#4caf50' },
          { label: 'Dirty', count: occupancy.dirty, color: '#ff9800' },
          { label: 'Maintenance', count: occupancy.maintenance, color: '#f44336' }
        ].map(l => (
          <div key={l.label} className="legend-item">
            <span className="legend-dot" style={{ background: l.color }} />
            <span className="legend-label">{l.label}</span>
            <span className="legend-count">{l.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueTrend() {
  const projection = useRevenueProjections();

  return (
    <div className="analytics-section">
      <h4 style={{ margin: '0 0 12px' }}>Revenue Overview</h4>
      <div className="rev-cards">
        <div className="rev-card">
          <span className="rev-label">Total Booked</span>
          <span className="rev-value">${projection.totalBooked?.toLocaleString() || '0'}</span>
        </div>
        <div className="rev-card">
          <span className="rev-label">Collected</span>
          <span className="rev-value">${projection.totalCollected?.toLocaleString() || '0'}</span>
        </div>
        <div className="rev-card">
          <span className="rev-label">Outstanding</span>
          <span className="rev-value">${projection.outstanding?.toLocaleString() || '0'}</span>
        </div>
        <div className="rev-card">
          <span className="rev-label">Avg per booking</span>
          <span className="rev-value">${projection.avgPerBooking?.toLocaleString() || '0'}</span>
        </div>
      </div>
    </div>
  );
}

function DepartmentBreakdown() {
  const bookings = useBookings();
  const stock = useStockItems();

  const depts = useMemo(() => [
    { name: 'Accommodation', pct: 65, color: '#1f5b39' },
    { name: 'F&B', pct: 20, color: '#b6964d' },
    { name: 'Transport', pct: 10, color: '#2c6e9c' },
    { name: 'Activities', pct: 5, color: '#7b4f9c' }
  ], []);

  return (
    <div className="analytics-section">
      <h4 style={{ margin: '0 0 12px' }}>Department Breakdown</h4>
      {depts.map(d => (
        <div key={d.name} className="dept-row">
          <div className="dept-header">
            <span className="dept-name">{d.name}</span>
            <span className="dept-pct">{d.pct}%</span>
          </div>
          <div className="dept-bar">
            <div className="dept-fill" style={{ width: `${d.pct}%`, background: d.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function AlertsPanel() {
  const bookings = useBookings();
  const stock = useStockItems();

  const alerts = useMemo(() => {
    const list = [];
    const pending = bookings.filter(b => b.status === 'pending');
    if (pending.length) list.push({ icon: 'alert-triangle', text: `${pending.length} pending deposit confirmations`, severity: 'warning' });
    const lowStock = stock.filter(s => s.status === 'low');
    if (lowStock.length) list.push({ icon: 'alert-triangle', text: `${lowStock.length} stock items below par`, severity: 'warning' });
    return list;
  }, [bookings, stock]);

  if (!alerts.length) return null;

  return (
    <div className="analytics-section">
      <h4 style={{ margin: '0 0 12px', color: '#d32f2f' }}>Alerts</h4>
      {alerts.map((a, i) => (
        <div key={i} className="alert-row">
          <Icon name={a.icon} size={14} style={{ color: a.severity === 'warning' ? '#ff9800' : '#f44336' }} />
          <span>{a.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const rooms = useRooms();
  const bookings = useBookings();
  const staff = useStaff();

  const stats = useMemo(() => ({
    occupancy: rooms.filter(r => r.status === 'occupied').length,
    totalRooms: rooms.length,
    activeBookings: bookings.filter(b => ['confirmed', 'checked_in'].includes(b.status)).length,
    onShift: staff.filter(s => s.shift !== 'off').length,
    totalStaff: staff.length
  }), [rooms, bookings, staff]);

  return (
    <div className="analytics-dashboard">
      <div className="stat-grid">
        <StatCard icon="bed" label="Occupied" value={`${stats.occupancy}/${stats.totalRooms}`} sub={`${stats.totalRooms ? Math.round(stats.occupancy / stats.totalRooms * 100) : 0}%`} color="#1f5b39" />
        <StatCard icon="users" label="Active Bookings" value={stats.activeBookings} color="#2c6e9c" />
        <StatCard icon="dollar-sign" label="Avg Rate" value="$185" sub="per night" color="#b6964d" />
        <StatCard icon="trending-up" label="On Shift" value={`${stats.onShift}/${stats.totalStaff}`} color="#4caf50" />
      </div>

      <OccupancyChart />
      <RevenueTrend />
      <DepartmentBreakdown />
      <AlertsPanel />
    </div>
  );
}

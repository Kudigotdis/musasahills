import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import Icon from '../shared/Icon';

const STAFF_MODULES = [
  { to: '/staff/analytics', label: 'Analytics', icon: 'trending-up' },
  { to: '/staff/rooms', label: 'Rooms', icon: 'bed' },
  { to: '/staff/bookings', label: 'Bookings', icon: 'calendar' },
  { to: '/staff/revenue', label: 'Revenue', icon: 'dollar-sign' },
  { to: '/staff/stock', label: 'Stock', icon: 'ticket' },
  { to: '/staff/transit', label: 'Transit', icon: 'users' },
  { to: '/staff/global', label: 'Global', icon: 'bell' },
  { to: '/staff/guests', label: 'Guests', icon: 'user' },
  { to: '/staff/comms', label: 'Comms', icon: 'message-square' },
  { to: '/staff/gallery', label: 'Gallery', icon: 'upload' },
  { to: '/staff/settings', label: 'Settings', icon: 'settings' },
  { to: '/staff/missing', label: 'Missing', icon: 'star' }
];

export default function StaffDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleBack() {
    logout();
    navigate('/');
  }

  return (
    <div className="staff-dashboard">
      <header className="staff-dash-header">
        <button className="staff-dash-back" onClick={handleBack}>
          <Icon name="arrow-left" size={16} />
          <span>Back to Public</span>
        </button>
        <h1>Staff Dashboard</h1>
        <div />
      </header>
      <div className="staff-dash-body">
        <nav className="staff-dash-nav">
          {STAFF_MODULES.map(mod => (
            <NavLink
              key={mod.to}
              to={mod.to}
              className={({ isActive }) => `staff-dash-btn ${isActive ? 'staff-dash-btn-active' : ''}`}
            >
              <Icon name={mod.icon} size={20} />
              <span>{mod.label}</span>
            </NavLink>
          ))}
        </nav>
        <main className="staff-dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

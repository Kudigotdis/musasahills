import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../shared/Icon';

const PUBLIC_TABS = [
  { to: '/', label: 'Garden', icon: 'tree' },
  { to: '/weddings', label: 'Weddings', icon: 'heart' },
  { to: '/activities', label: 'Activities', icon: 'zap' },
  { to: '/rooms', label: 'Rooms', icon: 'bed' },
  { to: '/menu', label: 'Menu', icon: 'menu' }
];

const FLOATING_ROUTES = ['/', '/weddings', '/activities'];

export default function PublicShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const showFloat = FLOATING_ROUTES.includes(location.pathname);

  return (
    <div className="public-shell">
      <div className="public-content">
        <Outlet />
      </div>

      <nav className="bottom-nav-5">
        {PUBLIC_TABS.map(tab => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) => `bn5-tab ${isActive ? 'bn5-active' : ''}`}
          >
            <Icon name={tab.icon} size={18} />
          </NavLink>
        ))}
      </nav>

      {showFloat && (
        <button className="rooms-float-btn" onClick={() => navigate('/rooms')}>
          <Icon name="bed" size={18} />
          <span>Book a Room</span>
        </button>
      )}
    </div>
  );
}

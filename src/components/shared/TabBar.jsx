import { NavLink } from 'react-router-dom';

export default function TabBar({ tabs = [] }) {
  if (tabs.length === 0) return null;
  return (
    <nav className="tabs tabs-bottom" aria-label="Primary">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}

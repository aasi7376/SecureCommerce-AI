import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ unreadCount }) => (
  <nav className="sidebar-nav">
    {[
      { to: '/', icon: '📊', label: 'Dashboard' },
      { to: '/transactions', icon: '💳', label: 'Transactions' },
      { to: '/alerts', icon: '🔔', label: 'Alerts', badge: unreadCount },
      { to: '/analytics', icon: '📈', label: 'Analytics' },
      { to: '/settings', icon: '⚙️', label: 'Settings' },
    ].map(({ to, icon, label, badge }) => (
      <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span className="nav-icon">{icon}</span>
        {label}
        {badge > 0 && <span className="nav-badge">{badge}</span>}
      </NavLink>
    ))}
  </nav>
);

export default Sidebar;
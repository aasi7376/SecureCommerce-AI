import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import './Layout.css';

const Layout = () => {
  const { user, logout } = useAuth();
  const { liveAlerts } = useSocket();
  const navigate = useNavigate();
  const unreadCount = liveAlerts.length;

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="layout">
      {/* Floating 3D background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="shape-3d shape-cube" />
      <div className="shape-3d shape-ring" />
      <div className="shape-3d shape-triangle" />

      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">🛡️</span>
          <div>
            <div className="brand-name">SecureCommerce</div>
            <div className="brand-tag">AI SECURITY PLATFORM</div>
          </div>
        </div>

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

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{user?.name?.charAt(0)}</div>
            <div>
              <p className="user-name">{user?.name}</p>
              <p className="user-role">{user?.role}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
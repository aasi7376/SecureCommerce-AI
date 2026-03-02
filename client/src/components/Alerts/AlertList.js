import React from 'react';
import AlertCard from './AlertCard';

const AlertList = ({ alerts, onMarkRead, onResolve }) => {
  if (alerts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px', color: '#9ca3af' }}>
        <span style={{ fontSize: '64px', display: 'block', marginBottom: '16px' }}>🛡️</span>
        <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: '22px', fontWeight: 800, color: '#1e1b4b', marginBottom: '8px' }}>No Alerts Found</h3>
        <p>Your system is secure!</p>
      </div>
    );
  }

  return (
    <div className="alerts-list">
      {alerts.map((alert) => (
        <AlertCard key={alert._id} alert={alert} onMarkRead={onMarkRead} onResolve={onResolve} />
      ))}
    </div>
  );
};

export default AlertList;
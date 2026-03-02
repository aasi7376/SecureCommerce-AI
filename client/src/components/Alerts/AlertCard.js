import React from 'react';

const severityIcons = { critical: '🚨', high: '⚠️', medium: '🔔', low: '💡' };

const AlertCard = ({ alert, onMarkRead, onResolve }) => (
  <div className={`alert-card severity-${alert.severity} ${!alert.isRead ? 'unread' : ''}`}>
    <div className="alert-left">
      <div className={`alert-severity-icon severity-${alert.severity}`}>
        {severityIcons[alert.severity]}
      </div>
      <div className="alert-body">
        <div className="alert-top-row">
          <span className={`severity-badge severity-${alert.severity}`}>{alert.severity.toUpperCase()}</span>
          <span className="alert-type-tag">{alert.type}</span>
          {!alert.isRead && <span className="new-tag">NEW</span>}
          {alert.isResolved && <span className="resolved-tag">✅ RESOLVED</span>}
        </div>
        <p className="alert-message">{alert.message}</p>
        <p className="alert-time-full">🕐 {new Date(alert.createdAt).toLocaleString()}</p>
      </div>
    </div>
    <div className="alert-actions">
      {!alert.isRead && (
        <button className="btn-action btn-read" onClick={() => onMarkRead(alert._id)}>Mark Read</button>
      )}
      {!alert.isResolved && (
        <button className="btn-action btn-resolve" onClick={() => onResolve(alert._id)}>Resolve</button>
      )}
    </div>
  </div>
);

export default AlertCard;
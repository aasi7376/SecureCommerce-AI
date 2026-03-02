import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useSocket } from '../context/SocketContext';
import './Alerts.css';

const severityColors = {
  critical: 'severity-critical',
  high: 'severity-high',
  medium: 'severity-medium',
  low: 'severity-low',
};

const severityIcons = {
  critical: '🚨',
  high: '⚠️',
  medium: '🔔',
  low: '💡',
};

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ isRead: '', severity: '' });
  const [unreadCount, setUnreadCount] = useState(0);
  const { liveAlerts } = useSocket();

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filter);
      const [alertsRes, countRes] = await Promise.all([
        api.get(`/alerts?${params}`),
        api.get('/alerts/unread/count'),
      ]);
      setAlerts(alertsRes.data.alerts);
      setUnreadCount(countRes.data.count);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAlerts(); }, [filter]);

  useEffect(() => {
    if (liveAlerts.length > 0) fetchAlerts();
  }, [liveAlerts]);

  const markAsRead = async (id) => {
    try {
      await api.patch(`/alerts/${id}/read`);
      fetchAlerts();
    } catch (err) { console.error(err); }
  };

  const resolveAlert = async (id) => {
    try {
      await api.patch(`/alerts/${id}/resolve`);
      fetchAlerts();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Security Alerts</h1>
          <p className="page-subtitle">
            {unreadCount > 0 ? (
              <span className="unread-tag">🔴 {unreadCount} unread alerts</span>
            ) : (
              '✅ All alerts read'
            )}
          </p>
        </div>
      </div>

      {/* Live Alert Banner */}
      {liveAlerts.length > 0 && (
        <div className="live-banner">
          <span className="live-dot" />
          <span>🚨 {liveAlerts.length} new live alert{liveAlerts.length > 1 ? 's' : ''} detected in real-time</span>
        </div>
      )}

      {/* Filters */}
      <div className="card filters-card">
        <div className="filters-row">
          <div className="filter-group">
            <label className="form-label">Read Status</label>
            <select value={filter.isRead} onChange={(e) => setFilter({ ...filter, isRead: e.target.value })}>
              <option value="">All Alerts</option>
              <option value="false">Unread</option>
              <option value="true">Read</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="form-label">Severity</label>
            <select value={filter.severity} onChange={(e) => setFilter({ ...filter, severity: e.target.value })}>
              <option value="">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <button className="btn btn-outline" onClick={() => setFilter({ isRead: '', severity: '' })}>Clear</button>
        </div>
      </div>

      {/* Alerts List */}
      {loading ? (
        <div className="table-loading">
          <div className="loading-spinner" />
          <p>Loading alerts...</p>
        </div>
      ) : alerts.length === 0 ? (
        <div className="empty-alerts-page">
          <span>🛡️</span>
          <h3>No Alerts Found</h3>
          <p>Your system is secure. No alerts match your filters.</p>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert) => (
            <div key={alert._id} className={`alert-card ${severityColors[alert.severity]} ${!alert.isRead ? 'unread' : ''}`}>
              <div className="alert-left">
                <div className={`alert-severity-icon ${severityColors[alert.severity]}`}>
                  {severityIcons[alert.severity]}
                </div>
                <div className="alert-body">
                  <div className="alert-top-row">
                    <span className={`severity-badge ${severityColors[alert.severity]}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                    <span className="alert-type-tag">{alert.type}</span>
                    {!alert.isRead && <span className="new-tag">NEW</span>}
                    {alert.isResolved && <span className="resolved-tag">✅ RESOLVED</span>}
                  </div>
                  <p className="alert-message">{alert.message}</p>
                  <p className="alert-time-full">
                    🕐 {new Date(alert.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="alert-actions">
                {!alert.isRead && (
                  <button className="btn-action btn-read" onClick={() => markAsRead(alert._id)}>
                    Mark Read
                  </button>
                )}
                {!alert.isResolved && (
                  <button className="btn-action btn-resolve" onClick={() => resolveAlert(alert._id)}>
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import './Dashboard.css';

const StatCard = ({ icon, label, value, sub, color, neon }) => (
  <div className={`stat-card ${neon}`}>
    <div className="stat-icon" style={{ background: color }}>{icon}</div>
    <div className="stat-info">
      <p className="stat-label">{label}</p>
      <h2 className="stat-value">{value}</h2>
      <p className="stat-sub">{sub}</p>
    </div>
    <div className="stat-glow" style={{ background: color }} />
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const { liveAlerts } = useSocket();
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [recentTx, setRecentTx] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, trendsRes, txRes] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/analytics/fraud-trends'),
          api.get('/transactions?limit=5'),
        ]);
        setSummary(summaryRes.data);
        setTrends(trendsRes.data.trends);
        setRecentTx(txRes.data.transactions);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-spinner" />
      <p>Loading dashboard...</p>
    </div>
  );

  const fraudRate = summary?.total > 0
    ? ((summary.flagged / summary.total) * 100).toFixed(1)
    : 0;

  return (
    <div className="page-container dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Security Dashboard</h1>
          <p className="page-subtitle">
            Welcome back, <strong>{user?.name}</strong> — here's your fraud overview
          </p>
        </div>
        <div className="header-badge">
          <span className="live-dot" />
          Live Monitoring
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <StatCard
          icon="💳"
          label="Total Transactions"
          value={summary?.total?.toLocaleString() || 0}
          sub="All time"
          color="linear-gradient(135deg, #7c3aed, #a78bfa)"
          neon="neon-purple"
        />
        <StatCard
          icon="🚨"
          label="Flagged Fraud"
          value={summary?.flagged?.toLocaleString() || 0}
          sub={`${fraudRate}% fraud rate`}
          color="linear-gradient(135deg, #ef4444, #f97316)"
          neon="neon-pink"
        />
        <StatCard
          icon="✅"
          label="Approved"
          value={summary?.approved?.toLocaleString() || 0}
          sub="Safe transactions"
          color="linear-gradient(135deg, #10b981, #4ade80)"
          neon="neon-green"
        />
        <StatCard
          icon="💰"
          label="Total Volume"
          value={`$${(summary?.totalAmount || 0).toLocaleString()}`}
          sub="Approved amount"
          color="linear-gradient(135deg, #06b6d4, #3b82f6)"
          neon="neon-cyan"
        />
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Fraud Trends Chart */}
        <div className="card chart-card">
          <div className="chart-header">
            <h3 className="chart-title">📈 Fraud Trends</h3>
            <span className="chart-tag">Last 30 days</span>
          </div>
          {trends.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={trends}>
                <defs>
                  <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.1)" />
                <XAxis dataKey="_id" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255,255,255,0.9)',
                    border: '1px solid rgba(124,58,237,0.2)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(16px)',
                  }}
                />
                <Area type="monotone" dataKey="total" stroke="#7c3aed" strokeWidth={2} fill="url(#totalGrad)" name="Total" />
                <Area type="monotone" dataKey="fraud" stroke="#ef4444" strokeWidth={2} fill="url(#fraudGrad)" name="Fraud" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">No transaction data yet</div>
          )}
        </div>

        {/* Live Alerts */}
        <div className="card alerts-card">
          <div className="chart-header">
            <h3 className="chart-title">🔔 Live Alerts</h3>
            {liveAlerts.length > 0 && <span className="alert-count">{liveAlerts.length} new</span>}
          </div>
          <div className="live-alerts-list">
            {liveAlerts.length === 0 ? (
              <div className="empty-alerts">
                <span>🛡️</span>
                <p>All clear! No live alerts</p>
              </div>
            ) : (
              liveAlerts.slice(0, 5).map((alert, i) => (
                <div key={i} className={`live-alert-item severity-${alert.severity}`}>
                  <div className="alert-dot" />
                  <div>
                    <p className="alert-msg">{alert.message}</p>
                    <p className="alert-time">{new Date(alert.createdAt).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card recent-card">
        <div className="chart-header">
          <h3 className="chart-title">💳 Recent Transactions</h3>
          <a href="/transactions" className="view-all-link">View all →</a>
        </div>
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Fraud Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentTx.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', color: '#9ca3af', padding: '32px' }}>No transactions yet</td></tr>
            ) : (
              recentTx.map((tx) => (
                <tr key={tx._id}>
                  <td><span className="tx-id">{tx.transactionId?.slice(0, 8)}...</span></td>
                  <td>{tx.customerId}</td>
                  <td><strong>${tx.amount?.toLocaleString()}</strong></td>
                  <td>
                    <span className={`badge ${
                      tx.status === 'approved' ? 'badge-success' :
                      tx.status === 'flagged' ? 'badge-danger' :
                      tx.status === 'rejected' ? 'badge-warning' : 'badge-info'
                    }`}>{tx.status}</span>
                  </td>
                  <td>
                    <div className="score-bar">
                      <div className="score-fill" style={{
                        width: `${(tx.fraudScore || 0) * 100}%`,
                        background: tx.fraudScore > 0.7 ? '#ef4444' : tx.fraudScore > 0.4 ? '#f59e0b' : '#10b981'
                      }} />
                      <span className="score-text">{((tx.fraudScore || 0) * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td style={{ color: '#9ca3af', fontSize: '12px' }}>{new Date(tx.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
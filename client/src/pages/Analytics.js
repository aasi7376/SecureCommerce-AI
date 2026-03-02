import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import './Analytics.css';

const COLORS = ['#7c3aed', '#06b6d4', '#f472b6', '#4ade80', '#fb923c'];

const Analytics = () => {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [heatmap, setHeatmap] = useState([]);
  const [topRisks, setTopRisks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [s, t, h, r] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/analytics/fraud-trends'),
          api.get('/analytics/risk-heatmap'),
          api.get('/analytics/top-risks'),
        ]);
        setSummary(s.data);
        setTrends(t.data.trends);
        setHeatmap(h.data.heatmap);
        setTopRisks(r.data.risks);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-spinner" />
      <p>Loading analytics...</p>
    </div>
  );

  const pieData = [
    { name: 'Approved', value: summary?.approved || 0 },
    { name: 'Flagged', value: summary?.flagged || 0 },
    { name: 'Rejected', value: summary?.rejected || 0 },
  ];

  const fraudRate = summary?.total > 0
    ? ((summary.flagged / summary.total) * 100).toFixed(1)
    : 0;

  return (
    <div className="page-container analytics-page">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Risk Intelligence</h1>
          <p className="page-subtitle">Deep analytics and fraud insights for your platform</p>
        </div>
        <div className="analytics-score-card">
          <p className="score-label">Overall Fraud Rate</p>
          <h2 className="score-big" style={{
            color: fraudRate > 20 ? '#ef4444' : fraudRate > 10 ? '#f59e0b' : '#10b981'
          }}>{fraudRate}%</h2>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-row">
        {[
          { label: 'Total Transactions', value: summary?.total || 0, icon: '💳', color: '#7c3aed' },
          { label: 'Fraud Detected', value: summary?.flagged || 0, icon: '🚨', color: '#ef4444' },
          { label: 'Safe Transactions', value: summary?.approved || 0, icon: '✅', color: '#10b981' },
          { label: 'Total Volume', value: `$${(summary?.totalAmount || 0).toLocaleString()}`, icon: '💰', color: '#06b6d4' },
        ].map((kpi, i) => (
          <div key={i} className="kpi-card card">
            <div className="kpi-icon" style={{ background: `${kpi.color}20`, color: kpi.color }}>{kpi.icon}</div>
            <div>
              <p className="kpi-label">{kpi.label}</p>
              <h3 className="kpi-value">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="analytics-grid-2">
        {/* Fraud Trends */}
        <div className="card analytics-chart-card">
          <div className="chart-header">
            <h3 className="chart-title">📈 Transaction Trends</h3>
            <span className="chart-tag">Last 30 days</span>
          </div>
          {trends.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={trends}>
                <defs>
                  <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.08)" />
                <XAxis dataKey="_id" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <Tooltip contentStyle={{
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(16px)',
                }} />
                <Area type="monotone" dataKey="total" stroke="#7c3aed" strokeWidth={2.5} fill="url(#totalGrad)" name="Total" />
                <Area type="monotone" dataKey="fraud" stroke="#ef4444" strokeWidth={2.5} fill="url(#fraudGrad)" name="Fraud" />
              </AreaChart>
            </ResponsiveContainer>
          ) : <div className="empty-chart">No trend data available yet</div>}
        </div>

        {/* Pie Chart */}
        <div className="card analytics-chart-card">
          <div className="chart-header">
            <h3 className="chart-title">🍩 Transaction Breakdown</h3>
            <span className="chart-tag">By status</span>
          </div>
          {summary?.total > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%" cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  borderRadius: '12px',
                }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="empty-chart">No data available yet</div>}
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="analytics-grid-2">
        {/* Risk Heatmap */}
        <div className="card analytics-chart-card">
          <div className="chart-header">
            <h3 className="chart-title">🗺️ Risk by Location</h3>
            <span className="chart-tag">Avg fraud score</span>
          </div>
          {heatmap.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={heatmap.slice(0, 8)}>
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.08)" />
                <XAxis dataKey="_id" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} domain={[0, 1]} />
                <Tooltip contentStyle={{
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  borderRadius: '12px',
                }} />
                <Bar dataKey="avgRisk" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name="Avg Risk Score" />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="empty-chart">No location data available yet</div>}
        </div>

        {/* Top Risk Transactions */}
        <div className="card analytics-chart-card">
          <div className="chart-header">
            <h3 className="chart-title">🔥 Highest Risk Transactions</h3>
            <span className="chart-tag">Top 10</span>
          </div>
          {topRisks.length > 0 ? (
            <div className="risk-list">
              {topRisks.map((tx, i) => (
                <div key={tx._id} className="risk-item">
                  <div className="risk-rank" style={{
                    background: i < 3 ? 'linear-gradient(135deg,#ef4444,#f97316)' : 'rgba(124,58,237,0.1)',
                    color: i < 3 ? 'white' : 'var(--primary)',
                  }}>#{i + 1}</div>
                  <div className="risk-info">
                    <p className="risk-id">{tx.transactionId?.slice(0, 12)}...</p>
                    <p className="risk-customer">{tx.customerId}</p>
                  </div>
                  <div className="risk-right">
                    <p className="risk-amount">${tx.amount?.toLocaleString()}</p>
                    <div className="risk-score-pill" style={{
                      background: tx.fraudScore > 0.9 ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)',
                      color: tx.fraudScore > 0.9 ? '#dc2626' : '#d97706',
                    }}>
                      {((tx.fraudScore || 0) * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : <div className="empty-chart">No high-risk transactions yet</div>}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
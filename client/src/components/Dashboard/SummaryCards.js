import React from 'react';

const SummaryCards = ({ summary }) => {
  const fraudRate = summary?.total > 0
    ? ((summary.flagged / summary.total) * 100).toFixed(1) : 0;

  const cards = [
    { icon: '💳', label: 'Total Transactions', value: summary?.total?.toLocaleString() || 0, sub: 'All time', color: 'linear-gradient(135deg,#7c3aed,#a78bfa)', glow: 'rgba(124,58,237,0.2)' },
    { icon: '🚨', label: 'Flagged Fraud', value: summary?.flagged?.toLocaleString() || 0, sub: `${fraudRate}% fraud rate`, color: 'linear-gradient(135deg,#ef4444,#f97316)', glow: 'rgba(239,68,68,0.2)' },
    { icon: '✅', label: 'Approved', value: summary?.approved?.toLocaleString() || 0, sub: 'Safe transactions', color: 'linear-gradient(135deg,#10b981,#4ade80)', glow: 'rgba(16,185,129,0.2)' },
    { icon: '💰', label: 'Total Volume', value: `$${(summary?.totalAmount || 0).toLocaleString()}`, sub: 'Approved amount', color: 'linear-gradient(135deg,#06b6d4,#3b82f6)', glow: 'rgba(6,182,212,0.2)' },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, i) => (
        <div key={i} className="stat-card" style={{ boxShadow: `0 4px 24px ${card.glow}` }}>
          <div className="stat-icon" style={{ background: card.color }}>{card.icon}</div>
          <div className="stat-info">
            <p className="stat-label">{card.label}</p>
            <h2 className="stat-value">{card.value}</h2>
            <p className="stat-sub">{card.sub}</p>
          </div>
          <div className="stat-glow" style={{ background: card.color }} />
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
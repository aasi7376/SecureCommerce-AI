import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RiskHeatmap = ({ heatmap }) => {
  if (!heatmap || heatmap.length === 0) {
    return <div className="empty-chart">No location data available yet</div>;
  }

  return (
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
        <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: '12px' }} />
        <Bar dataKey="avgRisk" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name="Avg Risk Score" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RiskHeatmap;
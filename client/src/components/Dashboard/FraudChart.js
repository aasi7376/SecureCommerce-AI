import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const FraudChart = ({ trends }) => {
  if (!trends || trends.length === 0) {
    return <div className="empty-chart">No trend data available yet</div>;
  }

  return (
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
        <Tooltip contentStyle={{
          background: 'rgba(255,255,255,0.9)',
          border: '1px solid rgba(124,58,237,0.2)',
          borderRadius: '12px',
          backdropFilter: 'blur(16px)',
        }} />
        <Area type="monotone" dataKey="total" stroke="#7c3aed" strokeWidth={2} fill="url(#totalGrad)" name="Total" />
        <Area type="monotone" dataKey="fraud" stroke="#ef4444" strokeWidth={2} fill="url(#fraudGrad)" name="Fraud" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default FraudChart;
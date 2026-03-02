import React from 'react';

const statusColors = {
  approved: 'badge-success',
  flagged: 'badge-danger',
  rejected: 'badge-warning',
  pending: 'badge-info',
};

const RecentTransactions = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
        <span style={{ fontSize: '36px' }}>💳</span>
        <p style={{ marginTop: '12px' }}>No transactions yet</p>
      </div>
    );
  }

  return (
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
        {transactions.map((tx) => (
          <tr key={tx._id}>
            <td><span className="tx-id">{tx.transactionId?.slice(0, 8)}...</span></td>
            <td>{tx.customerId}</td>
            <td><strong>${tx.amount?.toLocaleString()}</strong></td>
            <td><span className={`badge ${statusColors[tx.status]}`}>{tx.status}</span></td>
            <td>
              <div className="score-bar">
                <div className="score-fill" style={{
                  width: `${(tx.fraudScore || 0) * 100}%`,
                  background: tx.fraudScore > 0.7 ? '#ef4444' : tx.fraudScore > 0.4 ? '#f59e0b' : '#10b981',
                  height: '6px', borderRadius: '999px',
                }} />
                <span className="score-text">{((tx.fraudScore || 0) * 100).toFixed(0)}%</span>
              </div>
            </td>
            <td style={{ color: '#9ca3af', fontSize: '12px' }}>{new Date(tx.createdAt).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RecentTransactions;
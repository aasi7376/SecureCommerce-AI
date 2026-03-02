import React from 'react';

const statusColors = {
  approved: 'badge-success',
  flagged: 'badge-danger',
  rejected: 'badge-warning',
  pending: 'badge-info',
};

const TransactionTable = ({ transactions }) => (
  <table>
    <thead>
      <tr>
        <th>Transaction ID</th>
        <th>Customer</th>
        <th>Amount</th>
        <th>Method</th>
        <th>Location</th>
        <th>Status</th>
        <th>Fraud Score</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      {transactions.length === 0 ? (
        <tr><td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>No transactions found</td></tr>
      ) : (
        transactions.map((tx) => (
          <tr key={tx._id}>
            <td><span className="tx-id">{tx.transactionId?.slice(0, 10)}...</span></td>
            <td>{tx.customerId}</td>
            <td><strong>${tx.amount?.toLocaleString()}</strong></td>
            <td><span className="method-tag">{tx.paymentMethod}</span></td>
            <td>{tx.location || '—'}</td>
            <td><span className={`badge ${statusColors[tx.status]}`}>{tx.status}</span></td>
            <td>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ flex: 1, height: '6px', background: 'rgba(0,0,0,0.06)', borderRadius: '999px', overflow: 'hidden', minWidth: '60px' }}>
                  <div style={{
                    height: '100%', borderRadius: '999px',
                    width: `${(tx.fraudScore || 0) * 100}%`,
                    background: tx.fraudScore > 0.7 ? 'linear-gradient(90deg,#ef4444,#f97316)' :
                      tx.fraudScore > 0.4 ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' :
                        'linear-gradient(90deg,#10b981,#4ade80)'
                  }} />
                </div>
                <span style={{ fontSize: '11px', fontFamily: 'Space Mono,monospace', color: '#9ca3af' }}>
                  {((tx.fraudScore || 0) * 100).toFixed(0)}%
                </span>
              </div>
            </td>
            <td style={{ fontSize: '12px', color: '#9ca3af', fontFamily: 'Space Mono,monospace' }}>
              {new Date(tx.createdAt).toLocaleDateString()}
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
);

export default TransactionTable;
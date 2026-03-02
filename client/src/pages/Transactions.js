import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './Transactions.css';

const statusColors = {
  approved: 'badge-success',
  flagged: 'badge-danger',
  rejected: 'badge-warning',
  pending: 'badge-info',
};

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({ status: '', startDate: '', endDate: '' });
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    customerId: '', amount: '', currency: 'USD',
    paymentMethod: 'credit_card', ipAddress: '', location: '', deviceInfo: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 15, ...filters });
      const res = await api.get(`/transactions?${params}`);
      setTransactions(res.data.transactions);
      setPages(res.data.pages);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTransactions(); }, [page, filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1);
  };

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);
    try {
      const res = await api.post('/transactions', { ...form, amount: parseFloat(form.amount) });
      setSubmitResult(res.data);
      fetchTransactions();
    } catch (err) {
      setSubmitResult({ error: err.response?.data?.message || 'Failed' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{total} total transactions monitored</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowModal(true); setSubmitResult(null); }}>
          + New Transaction
        </button>
      </div>

      {/* Filters */}
      <div className="card filters-card">
        <div className="filters-row">
          <div className="filter-group">
            <label className="form-label">Status</label>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">All Status</option>
              <option value="approved">Approved</option>
              <option value="flagged">Flagged</option>
              <option value="rejected">Rejected</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="form-label">Start Date</label>
            <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} />
          </div>
          <div className="filter-group">
            <label className="form-label">End Date</label>
            <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} />
          </div>
          <button className="btn btn-outline" onClick={() => { setFilters({ status: '', startDate: '', endDate: '' }); setPage(1); }}>
            Clear
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card table-card">
        {loading ? (
          <div className="table-loading">
            <div className="loading-spinner" />
            <p>Loading transactions...</p>
          </div>
        ) : (
          <>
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
                  <tr>
                    <td colSpan="8" className="empty-table">
                      <span>💳</span>
                      <p>No transactions found</p>
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => (
                    <tr key={tx._id}>
                      <td>
                        <span className="tx-id">{tx.transactionId?.slice(0, 10)}...</span>
                      </td>
                      <td>{tx.customerId}</td>
                      <td><strong>${tx.amount?.toLocaleString()}</strong> <span className="currency">{tx.currency}</span></td>
                      <td><span className="method-tag">{tx.paymentMethod}</span></td>
                      <td>{tx.location || '—'}</td>
                      <td><span className={`badge ${statusColors[tx.status]}`}>{tx.status}</span></td>
                      <td>
                        <div className="score-wrap">
                          <div className="score-bar-bg">
                            <div className="score-bar-fill" style={{
                              width: `${(tx.fraudScore || 0) * 100}%`,
                              background: tx.fraudScore > 0.7 ? 'linear-gradient(90deg,#ef4444,#f97316)' :
                                tx.fraudScore > 0.4 ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' :
                                  'linear-gradient(90deg,#10b981,#4ade80)'
                            }} />
                          </div>
                          <span className="score-num">{((tx.fraudScore || 0) * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="date-cell">{new Date(tx.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {/* Pagination */}
            {pages > 1 && (
              <div className="pagination">
                <button className="btn btn-outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
                <span className="page-info">Page {page} of {pages}</span>
                <button className="btn btn-outline" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>Next →</button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">💳 New Transaction</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            {submitResult ? (
              <div className={`submit-result ${submitResult.error ? 'result-error' : submitResult.fraudResult?.isFraud ? 'result-fraud' : 'result-safe'}`}>
                {submitResult.error ? (
                  <div className="result-content">
                    <span className="result-icon">❌</span>
                    <h3>Error</h3>
                    <p>{submitResult.error}</p>
                  </div>
                ) : (
                  <div className="result-content">
                    <span className="result-icon">{submitResult.fraudResult?.isFraud ? '🚨' : '✅'}</span>
                    <h3>{submitResult.fraudResult?.isFraud ? 'Fraud Detected!' : 'Transaction Approved'}</h3>
                    <p>Fraud Score: <strong>{((submitResult.fraudResult?.score || 0) * 100).toFixed(1)}%</strong></p>
                    <p>Status: <span className={`badge ${statusColors[submitResult.transaction?.status]}`}>{submitResult.transaction?.status}</span></p>
                  </div>
                )}
                <button className="btn btn-primary" onClick={() => { setShowModal(false); setSubmitResult(null); }}>Done</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Customer ID</label>
                    <input name="customerId" placeholder="CUST-001" value={form.customerId} onChange={handleFormChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Amount</label>
                    <input name="amount" type="number" placeholder="0.00" value={form.amount} onChange={handleFormChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Payment Method</label>
                    <select name="paymentMethod" value={form.paymentMethod} onChange={handleFormChange}>
                      <option value="credit_card">Credit Card</option>
                      <option value="debit_card">Debit Card</option>
                      <option value="paypal">PayPal</option>
                      <option value="crypto">Crypto</option>
                      <option value="bank_transfer">Bank Transfer</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Currency</label>
                    <select name="currency" value={form.currency} onChange={handleFormChange}>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="INR">INR</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">IP Address</label>
                    <input name="ipAddress" placeholder="192.168.1.1" value={form.ipAddress} onChange={handleFormChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location</label>
                    <input name="location" placeholder="New York, US" value={form.location} onChange={handleFormChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Device Info</label>
                  <input name="deviceInfo" placeholder="Chrome / Windows 10" value={form.deviceInfo} onChange={handleFormChange} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Analyzing...' : '🤖 Submit & Analyze'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
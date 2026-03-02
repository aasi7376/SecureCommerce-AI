import React, { useState } from 'react';

const TransactionModal = ({ onClose, onSubmit, submitting, result }) => {
  const [form, setForm] = useState({
    customerId: '', amount: '', currency: 'USD',
    paymentMethod: 'credit_card', ipAddress: '', location: '', deviceInfo: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, amount: parseFloat(form.amount) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">💳 New Transaction</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {result ? (
          <div className={`submit-result ${result.error ? 'result-error' : result.fraudResult?.isFraud ? 'result-fraud' : 'result-safe'}`}>
            <div className="result-content">
              <span className="result-icon">{result.error ? '❌' : result.fraudResult?.isFraud ? '🚨' : '✅'}</span>
              <h3>{result.error ? 'Error' : result.fraudResult?.isFraud ? 'Fraud Detected!' : 'Transaction Approved'}</h3>
              {!result.error && <p>Fraud Score: <strong>{((result.fraudResult?.score || 0) * 100).toFixed(1)}%</strong></p>}
              {result.error && <p>{result.error}</p>}
            </div>
            <button className="btn btn-primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Customer ID</label>
                <input name="customerId" placeholder="CUST-001" value={form.customerId} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Amount</label>
                <input name="amount" type="number" placeholder="0.00" value={form.amount} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                  <option value="credit_card">Credit Card</option>
                  <option value="debit_card">Debit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="crypto">Crypto</option>
                  <option value="bank_transfer">Bank Transfer</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Currency</label>
                <select name="currency" value={form.currency} onChange={handleChange}>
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
                <input name="ipAddress" placeholder="192.168.1.1" value={form.ipAddress} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input name="location" placeholder="New York, US" value={form.location} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Device Info</label>
              <input name="deviceInfo" placeholder="Chrome / Windows 10" value={form.deviceInfo} onChange={handleChange} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Analyzing...' : '🤖 Submit & Analyze'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TransactionModal;
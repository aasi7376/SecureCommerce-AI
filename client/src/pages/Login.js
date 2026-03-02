import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Animated background orbs */}
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />

      {/* Floating shapes */}
      <div className="auth-shape shape-a" />
      <div className="auth-shape shape-b" />
      <div className="auth-shape shape-c" />
      <div className="auth-shape shape-d" />

      <div className="auth-wrapper">
        {/* Left Panel */}
        <div className="auth-left-panel">
          <div className="auth-brand">
            <span className="auth-brand-icon">🛡️</span>
            <span className="auth-brand-name">SecureCommerce AI</span>
          </div>
          <h2 className="auth-left-title">Protect your business with AI-powered fraud detection</h2>
          <p className="auth-left-sub">Real-time monitoring, smart alerts, and deep analytics — all in one platform.</p>
          <div className="auth-features">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">🤖</div>
              <div>
                <p className="auth-feature-title">AI Fraud Detection</p>
                <p className="auth-feature-desc">ML models scoring every transaction in real-time</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">⚡</div>
              <div>
                <p className="auth-feature-title">Instant Alerts</p>
                <p className="auth-feature-desc">Live WebSocket notifications on fraud events</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">📊</div>
              <div>
                <p className="auth-feature-title">Deep Analytics</p>
                <p className="auth-feature-desc">Risk heatmaps, trends, and cohort analysis</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">🏢</div>
              <div>
                <p className="auth-feature-title">Multi-Tenant</p>
                <p className="auth-feature-desc">Secure data isolation for every organization</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="auth-right-panel">
          <div className="auth-card">
            <div className="auth-card-top">
              <h1 className="auth-title">Welcome back 👋</h1>
              <p className="auth-subtitle">Sign in to your dashboard</p>
            </div>

            {error && (
              <div className="auth-error">
                <span>⚠️</span> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <span className="input-icon">✉️</span>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="auth-btn" disabled={loading}>
                {loading ? (
                  <span className="btn-loading">
                    <span className="btn-spinner" /> Signing in...
                  </span>
                ) : 'Sign In →'}
              </button>
            </form>

            <div className="auth-divider"><span>or</span></div>

            <div className="auth-footer">
              <p>Don't have an account?</p>
              <Link to="/register" className="auth-link-btn">Create free account →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
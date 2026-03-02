import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', organizationName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />
      <div className="auth-shape shape-a" />
      <div className="auth-shape shape-b" />
      <div className="auth-shape shape-c" />

      <div className="auth-wrapper">
        {/* Left Panel */}
        <div className="auth-left-panel">
          <div className="auth-brand">
            <span className="auth-brand-icon">🛡️</span>
            <span className="auth-brand-name">SecureCommerce AI</span>
          </div>
          <h2 className="auth-left-title">Start protecting your business today</h2>
          <p className="auth-left-sub">Join hundreds of businesses using AI-powered fraud detection to secure their transactions.</p>
          <div className="auth-features">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">🚀</div>
              <div>
                <p className="auth-feature-title">Quick Setup</p>
                <p className="auth-feature-desc">Get started in minutes with zero configuration</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">🔐</div>
              <div>
                <p className="auth-feature-title">Secure by Default</p>
                <p className="auth-feature-desc">Enterprise-grade security out of the box</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">📊</div>
              <div>
                <p className="auth-feature-title">Instant Analytics</p>
                <p className="auth-feature-desc">Real-time fraud insights from day one</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">🆓</div>
              <div>
                <p className="auth-feature-title">Free to Start</p>
                <p className="auth-feature-desc">No credit card required for free plan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="auth-right-panel">
          <div className="auth-card">
            <div className="auth-card-top">
              <h1 className="auth-title">Create Account 🚀</h1>
              <p className="auth-subtitle">Set up your organization in seconds</p>
            </div>

            {error && <div className="auth-error"><span>⚠️</span> {error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-wrapper">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Organization</label>
                  <div className="input-wrapper">
                    <span className="input-icon">🏢</span>
                    <input
                      type="text"
                      placeholder="Your Company"
                      value={form.organizationName}
                      onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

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
                    placeholder="Min 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="auth-btn" disabled={loading}>
                {loading ? (
                  <span className="btn-loading">
                    <span className="btn-spinner" /> Creating Account...
                  </span>
                ) : 'Create Account →'}
              </button>
            </form>

            <div className="auth-divider"><span>or</span></div>

            <div className="auth-footer">
              <p>Already have an account?</p>
              <Link to="/login" className="auth-link-btn">Sign in instead →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
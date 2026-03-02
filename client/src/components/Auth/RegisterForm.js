import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RegisterForm = () => {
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
    <form onSubmit={handleSubmit}>
      {error && <div className="auth-error">⚠️ {error}</div>}
      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input type="text" placeholder="John Doe" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div className="form-group">
        <label className="form-label">Organization</label>
        <input type="text" placeholder="Your Company" value={form.organizationName}
          onChange={(e) => setForm({ ...form, organizationName: e.target.value })} required />
      </div>
      <div className="form-group">
        <label className="form-label">Email</label>
        <input type="email" placeholder="you@company.com" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </div>
      <div className="form-group">
        <label className="form-label">Password</label>
        <input type="password" placeholder="Min 6 characters" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      </div>
      <button type="submit" className="auth-btn" disabled={loading}>
        {loading ? 'Creating...' : 'Create Account →'}
      </button>
      <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px', color: '#6b7280' }}>
        Have account? <Link to="/login" style={{ color: '#7c3aed', fontWeight: 600 }}>Sign In</Link>
      </p>
    </form>
  );
};

export default RegisterForm;
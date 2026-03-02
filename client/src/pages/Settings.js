import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Settings.css';

const Settings = () => {
  const { user } = useAuth();
  const [org, setOrg] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [orgForm, setOrgForm] = useState({
    name: '',
    domain: '',
    plan: 'Free',
    settings: { fraudThreshold: 0.7, alertEmail: '' },
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [orgRes, membersRes] = await Promise.all([
          api.get('/organizations'),
          api.get('/organizations/members'),
        ]);
        setOrg(orgRes.data.organization);
        setMembers(membersRes.data.members);
        setOrgForm({
          name: orgRes.data.organization?.name || '',
          domain: orgRes.data.organization?.domain || '',
          plan: orgRes.data.organization?.plan || 'Free',
          settings: {
            fraudThreshold: orgRes.data.organization?.settings?.fraudThreshold || 0.7,
            alertEmail: orgRes.data.organization?.settings?.alertEmail || '',
          },
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/organizations', orgForm);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveMember = async (userId) => {
    if (!window.confirm('Remove this member?')) return;
    try {
      await api.delete(`/organizations/members/${userId}`);
      setMembers(members.filter((m) => m._id !== userId));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-spinner" />
      <p>Loading settings...</p>
    </div>
  );

  return (
    <div className="page-container settings-page">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your organization and security preferences</p>
        </div>
        {saved && (
          <div className="saved-toast">✅ Settings saved successfully!</div>
        )}
      </div>

      <div className="settings-grid">
        {/* Left Column */}
        <div className="settings-left">

          {/* Organization Info */}
          <div className="card settings-card">
            <div className="settings-card-header">
              <span className="settings-icon">🏢</span>
              <div>
                <h3 className="settings-card-title">Organization</h3>
                <p className="settings-card-sub">Basic organization information</p>
              </div>
            </div>

            <div className="settings-form">
              <div className="form-group">
                <label className="form-label">Organization Name</label>
                <input
                  value={orgForm.name}
                  onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                  placeholder="Your Company"
                  disabled={user?.role !== 'Owner'}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Domain</label>
                <input
                  value={orgForm.domain}
                  onChange={(e) => setOrgForm({ ...orgForm, domain: e.target.value })}
                  placeholder="yourcompany.com"
                  disabled={user?.role !== 'Owner'}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Subscription Plan</label>
                <select
                  value={orgForm.plan}
                  onChange={(e) => setOrgForm({ ...orgForm, plan: e.target.value })}
                  disabled={user?.role !== 'Owner'}
                >
                  <option value="Free">Free</option>
                  <option value="Pro">Pro</option>
                  <option value="Enterprise">Enterprise</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="card settings-card">
            <div className="settings-card-header">
              <span className="settings-icon">🔐</span>
              <div>
                <h3 className="settings-card-title">Security Settings</h3>
                <p className="settings-card-sub">Configure fraud detection thresholds</p>
              </div>
            </div>

            <div className="settings-form">
              <div className="form-group">
                <label className="form-label">
                  Fraud Threshold: <strong style={{ color: 'var(--primary)' }}>
                    {orgForm.settings.fraudThreshold}
                  </strong>
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={orgForm.settings.fraudThreshold}
                  onChange={(e) => setOrgForm({
                    ...orgForm,
                    settings: { ...orgForm.settings, fraudThreshold: parseFloat(e.target.value) }
                  })}
                  className="range-input"
                  disabled={user?.role === 'Analyst'}
                />
                <div className="range-labels">
                  <span>Strict (0.1)</span>
                  <span>Lenient (1.0)</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Alert Email</label>
                <input
                  type="email"
                  value={orgForm.settings.alertEmail}
                  onChange={(e) => setOrgForm({
                    ...orgForm,
                    settings: { ...orgForm.settings, alertEmail: e.target.value }
                  })}
                  placeholder="alerts@yourcompany.com"
                  disabled={user?.role === 'Analyst'}
                />
              </div>
            </div>

            {user?.role !== 'Analyst' && (
              <button
                className="btn btn-primary save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? 'Saving...' : '💾 Save Settings'}
              </button>
            )}
          </div>

          {/* Plan Info */}
          <div className="card plan-card">
            <div className="plan-header">
              <div>
                <p className="plan-label">Current Plan</p>
                <h2 className="plan-name">{org?.plan || 'Free'}</h2>
              </div>
              <div className={`plan-badge plan-${org?.plan?.toLowerCase()}`}>
                {org?.plan === 'Enterprise' ? '👑' : org?.plan === 'Pro' ? '⚡' : '🆓'}
                {org?.plan}
              </div>
            </div>
            <div className="plan-features">
              {org?.plan === 'Free' && (
                <>
                  <p className="plan-feature">✅ Up to 1,000 transactions/month</p>
                  <p className="plan-feature">✅ Basic fraud detection</p>
                  <p className="plan-feature">✅ Email alerts</p>
                  <p className="plan-feature-off">❌ Advanced ML models</p>
                  <p className="plan-feature-off">❌ Priority support</p>
                </>
              )}
              {org?.plan === 'Pro' && (
                <>
                  <p className="plan-feature">✅ Up to 50,000 transactions/month</p>
                  <p className="plan-feature">✅ Advanced ML fraud detection</p>
                  <p className="plan-feature">✅ Real-time alerts</p>
                  <p className="plan-feature">✅ Risk heatmaps</p>
                  <p className="plan-feature-off">❌ Priority support</p>
                </>
              )}
              {org?.plan === 'Enterprise' && (
                <>
                  <p className="plan-feature">✅ Unlimited transactions</p>
                  <p className="plan-feature">✅ Custom ML models</p>
                  <p className="plan-feature">✅ Priority 24/7 support</p>
                  <p className="plan-feature">✅ Schema-per-tenant isolation</p>
                  <p className="plan-feature">✅ Dedicated infrastructure</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="settings-right">

          {/* User Profile */}
          <div className="card settings-card">
            <div className="settings-card-header">
              <span className="settings-icon">👤</span>
              <div>
                <h3 className="settings-card-title">Your Profile</h3>
                <p className="settings-card-sub">Your account information</p>
              </div>
            </div>
            <div className="profile-display">
              <div className="profile-avatar">{user?.name?.charAt(0)}</div>
              <div className="profile-info">
                <h3 className="profile-name">{user?.name}</h3>
                <p className="profile-email">{user?.email}</p>
                <span className={`role-badge role-${user?.role?.toLowerCase()}`}>{user?.role}</span>
              </div>
            </div>
          </div>

          {/* Team Members */}
          <div className="card settings-card">
            <div className="settings-card-header">
              <span className="settings-icon">👥</span>
              <div>
                <h3 className="settings-card-title">Team Members</h3>
                <p className="settings-card-sub">{members.length} members in your organization</p>
              </div>
            </div>

            <div className="members-list">
              {members.map((member) => (
                <div key={member._id} className="member-item">
                  <div className="member-avatar">{member.name?.charAt(0)}</div>
                  <div className="member-info">
                    <p className="member-name">{member.name}</p>
                    <p className="member-email">{member.email}</p>
                  </div>
                  <div className="member-right">
                    <span className={`role-badge role-${member.role?.toLowerCase()}`}>{member.role}</span>
                    {user?.role === 'Owner' && member._id !== user?.id && (
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveMember(member._id)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {user?.role !== 'Analyst' && (
              <button className="btn btn-outline invite-btn">
                + Invite Member
              </button>
            )}
          </div>

          {/* Tenant Info */}
          <div className="card settings-card">
            <div className="settings-card-header">
              <span className="settings-icon">🔑</span>
              <div>
                <h3 className="settings-card-title">Tenant Information</h3>
                <p className="settings-card-sub">Your unique tenant identifiers</p>
              </div>
            </div>
            <div className="tenant-info">
              <div className="tenant-row">
                <span className="tenant-label">Tenant ID</span>
                <span className="tenant-value">{org?.tenantId?.slice(0, 20)}...</span>
              </div>
              <div className="tenant-row">
                <span className="tenant-label">Organization ID</span>
                <span className="tenant-value">{org?._id?.slice(0, 20)}...</span>
              </div>
              <div className="tenant-row">
                <span className="tenant-label">Created</span>
                <span className="tenant-value">{new Date(org?.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="tenant-row">
                <span className="tenant-label">Status</span>
                <span className="badge badge-success">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
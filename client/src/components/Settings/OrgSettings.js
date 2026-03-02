import React from 'react';
import { useAuth } from '../../context/AuthContext';

const OrgSettings = ({ orgForm, setOrgForm, onSave, saving }) => {
  const { user } = useAuth();

  return (
    <div className="card settings-card">
      <div className="settings-card-header">
        <span className="settings-icon">🏢</span>
        <div>
          <h3 className="settings-card-title">Organization</h3>
          <p className="settings-card-sub">Basic organization settings</p>
        </div>
      </div>
      <div className="settings-form">
        <div className="form-group">
          <label className="form-label">Organization Name</label>
          <input value={orgForm.name} onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
            placeholder="Your Company" disabled={user?.role !== 'Owner'} />
        </div>
        <div className="form-group">
          <label className="form-label">Domain</label>
          <input value={orgForm.domain} onChange={(e) => setOrgForm({ ...orgForm, domain: e.target.value })}
            placeholder="yourcompany.com" disabled={user?.role !== 'Owner'} />
        </div>
        <div className="form-group">
          <label className="form-label">Fraud Threshold: <strong>{orgForm.settings?.fraudThreshold}</strong></label>
          <input type="range" min="0.1" max="1" step="0.05"
            value={orgForm.settings?.fraudThreshold}
            onChange={(e) => setOrgForm({ ...orgForm, settings: { ...orgForm.settings, fraudThreshold: parseFloat(e.target.value) } })}
            className="range-input" disabled={user?.role === 'Analyst'} />
        </div>
        <div className="form-group">
          <label className="form-label">Alert Email</label>
          <input type="email" value={orgForm.settings?.alertEmail}
            onChange={(e) => setOrgForm({ ...orgForm, settings: { ...orgForm.settings, alertEmail: e.target.value } })}
            placeholder="alerts@company.com" disabled={user?.role === 'Analyst'} />
        </div>
        {user?.role !== 'Analyst' && (
          <button className="btn btn-primary save-btn" onClick={onSave} disabled={saving}>
            {saving ? 'Saving...' : '💾 Save Settings'}
          </button>
        )}
      </div>
    </div>
  );
};

export default OrgSettings;
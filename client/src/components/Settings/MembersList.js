import React from 'react';
import { useAuth } from '../../context/AuthContext';

const MembersList = ({ members, onRemove }) => {
  const { user } = useAuth();

  return (
    <div className="card settings-card">
      <div className="settings-card-header">
        <span className="settings-icon">👥</span>
        <div>
          <h3 className="settings-card-title">Team Members</h3>
          <p className="settings-card-sub">{members.length} members</p>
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
                <button className="remove-btn" onClick={() => onRemove(member._id)}>Remove</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MembersList;
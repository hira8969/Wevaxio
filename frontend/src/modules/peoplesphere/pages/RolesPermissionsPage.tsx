import React, { useState } from 'react';
import { Plus, Edit, Shield } from 'lucide-react';
import { psRoles } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function RolesPermissionsPage() {
  const [showModal, setShowModal] = useState(false);

  const permissionsMap: Record<string, string[]> = {
    'HR Administrator': ['Employee Records', 'Payroll', 'Leave Approvals', 'Recruitment', 'Performance', 'Reports', 'Settings', 'Roles', 'Documents'],
    'Manager': ['View Team', 'Leave Approvals', 'Performance Reviews', 'View Payroll'],
    'Employee': ['View Profile', 'Apply Leave', 'Submit Expenses', 'View Documents', 'View Announcements'],
    'Finance Officer': ['Payroll Management', 'Expense Approvals', 'Financial Reports'],
    'Recruiter': ['Job Postings', 'Candidate Management', 'Interview Scheduling'],
  };

  const roleColors = ['blue', 'violet', 'teal', 'emerald', 'amber'] as const;

  return (
    <PSLayout pageTitle="Roles & Permissions">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Roles & Permissions</h1>
          <p className="ps-page-subtitle">Manage access control and role-based permissions</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={14} /> Add Role
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {psRoles.map((role, i) => (
          <div key={role.id} className="ps-card">
            <div className="ps-card-body">
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div className={`ps-stat-icon ${roleColors[i % roleColors.length]}`} style={{ width: 40, height: 40 }}>
                    <Shield size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ps-text)' }}>{role.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{role.description}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className={`ps-badge ps-badge-${roleColors[i % roleColors.length]}`}>{role.users} users</span>
                  <button className="ps-btn ps-btn-sm ps-btn-secondary"><Edit size={12} /> Edit</button>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {(permissionsMap[role.name] || []).map(perm => (
                  <span key={perm} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                    background: 'var(--ps-bg-alt)', border: '1px solid var(--ps-border)',
                    borderRadius: 4, padding: '0.2rem 0.5rem', fontSize: 11, color: 'var(--ps-text-secondary)'
                  }}>
                    <span style={{ width: 5, height: 5, background: 'var(--ps-emerald)', borderRadius: '50%' }}></span>
                    {perm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Create New Role</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Role Name *</label>
                  <input className="ps-input" placeholder="e.g. Team Lead" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Description</label>
                  <textarea className="ps-textarea" placeholder="Describe what this role can do…" />
                </div>
                <div>
                  <label className="ps-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Permissions</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.375rem' }}>
                    {['Employee Records', 'Leave Approvals', 'Payroll View', 'Performance Reviews', 'Recruitment', 'Reports', 'Documents', 'Announcements'].map(p => (
                      <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 13, cursor: 'pointer' }}>
                        <input type="checkbox" /> {p}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(false)}>Create Role</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

import React, { useState } from 'react';
import { Plus, Edit, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { psRoles } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type RoleItem = typeof psRoles[number];

const ALL_PERMISSIONS = [
  'Employee Records', 'Payroll', 'Leave Approvals', 'Recruitment',
  'Performance', 'Reports', 'Settings', 'Roles', 'Documents', 'Announcements'
];

export function RolesPermissionsPage() {
  const [roles, setRoles] = useState<RoleItem[]>(psRoles);
  const [permissionsMap, setPermissionsMap] = useState<Record<string, string[]>>({
    'HR Administrator': ['Employee Records', 'Payroll', 'Leave Approvals', 'Recruitment', 'Performance', 'Reports', 'Settings', 'Roles', 'Documents'],
    'Manager': ['View Team', 'Leave Approvals', 'Performance Reviews', 'View Payroll'],
    'Employee': ['View Profile', 'Apply Leave', 'Submit Expenses', 'View Documents', 'View Announcements'],
    'Finance Officer': ['Payroll Management', 'Expense Approvals', 'Financial Reports'],
    'Recruiter': ['Job Postings', 'Candidate Management', 'Interview Scheduling'],
  });
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleItem | null>(null);
  const [form, setForm] = useState({ name: '', description: '', permissions: [] as string[] });

  const roleColors = ['blue', 'violet', 'teal', 'emerald', 'amber'] as const;

  const openAdd = () => {
    setEditingRole(null);
    setForm({ name: '', description: '', permissions: ['Employee Records'] });
    setShowModal(true);
  };

  const openEdit = (role: RoleItem) => {
    setEditingRole(role);
    setForm({
      name: role.name,
      description: role.description,
      permissions: permissionsMap[role.name] || [],
    });
    setShowModal(true);
  };

  const togglePerm = (perm: string) => {
    setForm(f => ({
      ...f,
      permissions: f.permissions.includes(perm)
        ? f.permissions.filter(p => p !== perm)
        : [...f.permissions, perm],
    }));
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    const roleName = form.name.trim();
    if (editingRole) {
      setRoles(prev =>
        prev.map(r => (r.id === editingRole.id ? { ...r, name: roleName, description: form.description.trim() || r.description } : r))
      );
      setPermissionsMap(prev => ({ ...prev, [roleName]: form.permissions }));
      toast.success(`Updated role: ${roleName}`);
    } else {
      const newRole: RoleItem = {
        id: `role${roles.length + 1}`,
        name: roleName,
        description: form.description.trim() || 'Custom HRMS role',
        users: 0,
        permissions: form.permissions,
      };
      setRoles(prev => [...prev, newRole]);
      setPermissionsMap(prev => ({ ...prev, [roleName]: form.permissions }));
      toast.success(`Created role: ${roleName}`);
    }
    setShowModal(false);
  };

  return (
    <PSLayout pageTitle="Roles & Permissions">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Roles & Permissions</h1>
          <p className="ps-page-subtitle">Manage access control and role-based permissions</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={openAdd}>
            <Plus size={14} /> Add Role
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {roles.map((role, i) => (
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
                  <button className="ps-btn ps-btn-sm ps-btn-secondary" onClick={() => openEdit(role)}><Edit size={12} /> Edit</button>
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
              <div className="ps-modal-title">{editingRole ? `Edit Role · ${editingRole.name}` : 'Create New Role'}</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Role Name *</label>
                  <input className="ps-input" placeholder="e.g. Team Lead" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Description</label>
                  <textarea className="ps-textarea" placeholder="Describe what this role can do…" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                </div>
                <div>
                  <label className="ps-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Permissions</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.375rem' }}>
                    {ALL_PERMISSIONS.map(p => (
                      <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 13, cursor: 'pointer' }}>
                        <input type="checkbox" checked={form.permissions.includes(p)} onChange={() => togglePerm(p)} /> {p}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleSave}>{editingRole ? 'Save Role' : 'Create Role'}</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

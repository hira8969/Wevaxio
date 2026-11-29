import React, { useState } from 'react';
import { Plus, Users, DollarSign, ChevronRight, Edit, Trash2 } from 'lucide-react';
import { psDepartments } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function DepartmentManagementPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <PSLayout pageTitle="Departments">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Department Management</h1>
          <p className="ps-page-subtitle">{psDepartments.length} departments · {psDepartments.reduce((s, d) => s + d.employees, 0)} total employees</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={14} /> Add Department
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="ps-stat-grid ps-mb-6">
        {[
          { label: 'Total Departments', value: psDepartments.length, color: 'blue' },
          { label: 'Total Headcount', value: psDepartments.reduce((s, d) => s + d.employees, 0), color: 'violet' },
          { label: 'Total Budget (₨)', value: `${(psDepartments.reduce((s, d) => s + d.budget, 0) / 1000000).toFixed(1)}M`, color: 'emerald' },
          { label: 'Active Depts', value: psDepartments.filter(d => d.status === 'active').length, color: 'teal' },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}>
              <Users size={20} />
            </div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Department Cards Grid */}
      <div className="ps-grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {psDepartments.map(dept => (
          <div key={dept.id} className="ps-card" style={{ cursor: 'default' }}>
            <div className="ps-card-body" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ps-text)', marginBottom: 2 }}>{dept.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>Head: {dept.head}</div>
                </div>
                <span className={`ps-badge ${dept.status === 'active' ? 'ps-badge-emerald' : 'ps-badge-slate'}`}>
                  {dept.status}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ background: 'var(--ps-bg-alt)', borderRadius: 8, padding: '0.625rem' }}>
                  <div style={{ fontSize: 10, color: 'var(--ps-text-muted)', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Employees</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--ps-blue)' }}>{dept.employees}</div>
                </div>
                <div style={{ background: 'var(--ps-bg-alt)', borderRadius: 8, padding: '0.625rem' }}>
                  <div style={{ fontSize: 10, color: 'var(--ps-text-muted)', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Budget</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ps-violet)' }}>₨{(dept.budget / 1000).toFixed(0)}K</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.375rem' }}>
                <button className="ps-btn ps-btn-sm ps-btn-secondary" style={{ flex: 1 }}>
                  <ChevronRight size={12} /> View Team
                </button>
                <button className="ps-btn ps-btn-sm ps-btn-ghost"><Edit size={12} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Add Department</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Department Name *</label>
                  <input className="ps-input" placeholder="e.g. Customer Success" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Department Head *</label>
                  <input className="ps-input" placeholder="Select or enter name" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Annual Budget (₨)</label>
                  <input className="ps-input" type="number" placeholder="e.g. 200000" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Description</label>
                  <textarea className="ps-textarea" placeholder="Department description…" />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(false)}>Create Department</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, ChevronRight, Edit } from 'lucide-react';
import { toast } from 'sonner';
import { psDepartments, psEmployees } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type DeptItem = typeof psDepartments[number];

export function DepartmentManagementPage() {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState<DeptItem[]>(psDepartments);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [teamDept, setTeamDept] = useState<DeptItem | null>(null);
  const [form, setForm] = useState({ name: '', head: '', budget: '200000' });

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', head: '', budget: '200000' });
    setShowModal(true);
  };

  const openEdit = (dept: DeptItem) => {
    setEditingId(dept.id);
    setForm({ name: dept.name, head: dept.head, budget: String(dept.budget) });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.head.trim()) return;
    if (editingId) {
      setDepartments(prev =>
        prev.map(d => d.id === editingId ? { ...d, name: form.name.trim(), head: form.head.trim(), budget: Number(form.budget) || d.budget } : d)
      );
      toast.success('Department updated');
    } else {
      const newDept: DeptItem = {
        id: `d${departments.length + 1}`,
        name: form.name.trim(),
        head: form.head.trim(),
        employees: 0,
        budget: Number(form.budget) || 200000,
        status: 'active',
      };
      setDepartments(prev => [...prev, newDept]);
      toast.success('Department created');
    }
    setShowModal(false);
  };

  return (
    <PSLayout pageTitle="Departments">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Department Management</h1>
          <p className="ps-page-subtitle">{departments.length} departments · {departments.reduce((s, d) => s + d.employees, 0)} total employees</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={openAdd}>
            <Plus size={14} /> Add Department
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="ps-stat-grid ps-mb-6">
        {[
          { label: 'Total Departments', value: departments.length, color: 'blue' },
          { label: 'Total Headcount', value: departments.reduce((s, d) => s + d.employees, 0), color: 'violet' },
          { label: 'Total Budget (₨)', value: `${(departments.reduce((s, d) => s + d.budget, 0) / 1000000).toFixed(1)}M`, color: 'emerald' },
          { label: 'Active Depts', value: departments.filter(d => d.status === 'active').length, color: 'teal' },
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
        {departments.map(dept => (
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
                <button className="ps-btn ps-btn-sm ps-btn-secondary" style={{ flex: 1 }} onClick={() => setTeamDept(dept)}>
                  <ChevronRight size={12} /> View Team
                </button>
                <button className="ps-btn ps-btn-sm ps-btn-ghost" title="Edit Department" onClick={() => openEdit(dept)}><Edit size={12} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {teamDept && (
        <div className="ps-modal-overlay" onClick={() => setTeamDept(null)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">{teamDept.name} Team</div>
              <button className="ps-icon-btn" onClick={() => setTeamDept(null)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body" style={{ display: 'grid', gap: '0.5rem' }}>
              {psEmployees.filter(e => e.department === teamDept.name).map(emp => (
                <button
                  key={emp.id}
                  onClick={() => { setTeamDept(null); navigate(`/peoplesphere/employees/${emp.id}`); }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.625rem', borderRadius: 8, border: '1px solid var(--ps-border)',
                    background: 'var(--ps-bg-alt)', cursor: 'pointer', textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    <div className="ps-avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{emp.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{emp.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{emp.designation}</div>
                    </div>
                  </div>
                  <ChevronRight size={14} />
                </button>
              ))}
              {psEmployees.filter(e => e.department === teamDept.name).length === 0 && (
                <div className="ps-empty"><div className="ps-empty-title">No employees listed in mock directory</div></div>
              )}
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setTeamDept(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">{editingId ? 'Edit Department' : 'Add Department'}</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Department Name *</label>
                  <input className="ps-input" placeholder="e.g. Customer Success" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Department Head *</label>
                  <input className="ps-input" placeholder="Select or enter name" value={form.head} onChange={e => setForm(f => ({ ...f, head: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Annual Budget (₨)</label>
                  <input className="ps-input" type="number" placeholder="e.g. 200000" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleSave}>{editingId ? 'Save Changes' : 'Create Department'}</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

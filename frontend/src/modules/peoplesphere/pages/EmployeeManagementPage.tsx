import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Mail, Phone, Edit, Eye } from 'lucide-react';
import { psEmployees, psDepartments } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type EmployeeItem = typeof psEmployees[number];

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  joinDate: '2026-11-29',
  shift: 'Morning',
  salary: '100000',
};

export function EmployeeManagementPage() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState<EmployeeItem[]>(psEmployees);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = employees.filter(emp => {
    const matchSearch = emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'all' || emp.department === deptFilter;
    const matchStatus = statusFilter === 'all' || emp.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const statusBadge = (s: string) => {
    if (s === 'active') return 'ps-badge-emerald';
    if (s === 'on-leave') return 'ps-badge-amber';
    return 'ps-badge-slate';
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (emp: EmployeeItem) => {
    const parts = emp.name.split(' ');
    setEditingId(emp.id);
    setForm({
      firstName: parts[0] ?? '',
      lastName: parts.slice(1).join(' '),
      email: emp.email,
      phone: emp.phone,
      department: emp.department,
      designation: emp.designation,
      joinDate: emp.joinDate,
      shift: emp.shift,
      salary: String(emp.salary),
    });
    setShowModal(true);
  };

  const handleSave = () => {
    const fullName = `${form.firstName} ${form.lastName}`.trim();
    if (!fullName || !form.email.trim() || !form.department || !form.designation.trim()) return;

    const initials = fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(n => n[0].toUpperCase())
      .join('');

    if (editingId) {
      setEmployees(prev =>
        prev.map(emp =>
          emp.id === editingId
            ? {
                ...emp,
                name: fullName,
                email: form.email.trim(),
                phone: form.phone.trim() || emp.phone,
                department: form.department,
                designation: form.designation.trim(),
                joinDate: form.joinDate || emp.joinDate,
                shift: form.shift,
                salary: Number(form.salary) || emp.salary,
                avatar: initials || emp.avatar,
              }
            : emp
        )
      );
    } else {
      const nextNum = employees.length + 1;
      const newEmp: EmployeeItem = {
        id: `e${String(nextNum).padStart(3, '0')}`,
        name: fullName,
        email: form.email.trim(),
        department: form.department,
        designation: form.designation.trim(),
        status: 'active',
        joinDate: form.joinDate || '2026-11-29',
        salary: Number(form.salary) || 100000,
        phone: form.phone.trim() || '+92-300-0000000',
        avatar: initials || 'NE',
        shift: form.shift,
        employeeId: `WVX-${String(nextNum).padStart(4, '0')}`,
      };
      setEmployees(prev => [newEmp, ...prev]);
    }
    setShowModal(false);
  };

  return (
    <PSLayout pageTitle="Employees">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Employee Management</h1>
          <p className="ps-page-subtitle">{employees.length} total employees across all departments</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={openAddModal}>
            <Plus size={14} /> Add Employee
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="ps-filter-bar">
        <div className="ps-search" style={{ flex: 1, maxWidth: 320 }}>
          <Search size={13} style={{ color: 'var(--ps-text-subtle)', flexShrink: 0 }} />
          <input className="ps-search-input" placeholder="Search by name, email, role…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="ps-select" style={{ width: 'auto', minWidth: 160 }}
          value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
          <option value="all">All Departments</option>
          {psDepartments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>
        <select className="ps-select" style={{ width: 'auto', minWidth: 140 }}
          value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="on-leave">On Leave</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="ps-table-wrap">
        <table className="ps-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee ID</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Shift</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(emp => (
              <tr key={emp.id}>
                <td>
                  <button
                    onClick={() => navigate(`/peoplesphere/employees/${emp.id}`)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.625rem',
                      background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left'
                    }}
                  >
                    <div className="ps-avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{emp.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ps-text)' }}>{emp.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{emp.email}</div>
                    </div>
                  </button>
                </td>
                <td><span style={{ fontFamily: 'monospace', fontSize: 12 }}>{emp.employeeId}</span></td>
                <td>{emp.department}</td>
                <td>{emp.designation}</td>
                <td><span className="ps-badge ps-badge-indigo">{emp.shift}</span></td>
                <td>
                  <span className={`ps-badge ${statusBadge(emp.status)}`}>
                    {emp.status.replace('-', ' ')}
                  </span>
                </td>
                <td style={{ color: 'var(--ps-text-muted)', fontSize: 12 }}>{emp.joinDate}</td>
                <td>
                  <div className="ps-table-actions">
                    <button
                      className="ps-icon-btn"
                      title="View Profile"
                      onClick={() => navigate(`/peoplesphere/employees/${emp.id}`)}
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      className="ps-icon-btn"
                      title="Edit"
                      onClick={() => openEditModal(emp)}
                    >
                      <Edit size={14} />
                    </button>
                    <a className="ps-icon-btn" title="Email" href={`mailto:${emp.email}`}><Mail size={14} /></a>
                    <a className="ps-icon-btn" title="Phone" href={`tel:${emp.phone}`}><Phone size={14} /></a>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8}>
                  <div className="ps-empty">
                    <div className="ps-empty-title">No employees found</div>
                    <div className="ps-empty-desc">Try adjusting your search or filter criteria.</div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="ps-pagination">
          <span>Showing {filtered.length} of {employees.length} employees</span>
          <div className="ps-pagination-pages">
            <button className="ps-page-num active">1</button>
          </div>
        </div>
      </div>

      {/* Add / Edit Employee Modal */}
      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal ps-modal-lg" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">{editingId ? 'Edit Employee' : 'Add New Employee'}</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div className="ps-form-grid">
                <div className="ps-form-group">
                  <label className="ps-label">First Name *</label>
                  <input className="ps-input" placeholder="Enter first name"
                    value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Last Name *</label>
                  <input className="ps-input" placeholder="Enter last name"
                    value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Email Address *</label>
                  <input className="ps-input" type="email" placeholder="employee@wevaxio.com"
                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Phone Number</label>
                  <input className="ps-input" placeholder="+92-300-0000000"
                    value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Department *</label>
                  <select className="ps-select"
                    value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}>
                    <option value="">Select department</option>
                    {psDepartments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Designation *</label>
                  <input className="ps-input" placeholder="e.g. Senior Developer"
                    value={form.designation} onChange={e => setForm(f => ({ ...f, designation: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Join Date *</label>
                  <input className="ps-input" type="date"
                    value={form.joinDate} onChange={e => setForm(f => ({ ...f, joinDate: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Shift</label>
                  <select className="ps-select"
                    value={form.shift} onChange={e => setForm(f => ({ ...f, shift: e.target.value }))}>
                    <option value="Morning">Morning</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Basic Salary (₨)</label>
                  <input className="ps-input" type="number" placeholder="e.g. 100000"
                    value={form.salary} onChange={e => setForm(f => ({ ...f, salary: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleSave}>
                {editingId ? 'Save Changes' : 'Add Employee'}
              </button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

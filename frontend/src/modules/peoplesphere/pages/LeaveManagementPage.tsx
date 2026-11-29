import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Calendar, Download } from 'lucide-react';
import { toast } from 'sonner';
import { psLeaveRequests, psLeaveTypes, psEmployees } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';
import { downloadCsv } from '../utils/exportCsv';

export function LeaveManagementPage() {
  const [activeTab, setActiveTab] = useState<'requests' | 'leave-types' | 'balance'>('requests');
  const [filter, setFilter] = useState('all');
  const [requests, setRequests] = useState(psLeaveRequests);
  const [leaveTypes, setLeaveTypes] = useState(psLeaveTypes);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    employeeId: psEmployees[0].id,
    type: psLeaveTypes[0].name,
    from: '2026-12-01',
    to: '2026-12-02',
    reason: '',
  });

  const filtered = requests.filter(l => filter === 'all' || l.status === filter);

  const statusBadge = (s: string) => {
    if (s === 'approved') return 'ps-badge-emerald';
    if (s === 'pending') return 'ps-badge-amber';
    if (s === 'rejected') return 'ps-badge-rose';
    return 'ps-badge-slate';
  };

  const counts = {
    all: requests.length,
    pending: requests.filter(l => l.status === 'pending').length,
    approved: requests.filter(l => l.status === 'approved').length,
    rejected: requests.filter(l => l.status === 'rejected').length,
  };

  const handleAction = (id: string, status: 'approved' | 'rejected') => {
    setRequests(prev => prev.map(l => (l.id === id ? { ...l, status } : l)));
    toast.success(`Leave request ${status}`);
  };

  const handleExport = () => {
    downloadCsv(
      'leave-requests.csv',
      ['Employee', 'Type', 'From', 'To', 'Days', 'Reason', 'Status'],
      filtered.map(l => [l.employeeName, l.type, l.from, l.to, l.days, l.reason, l.status])
    );
    toast.success('Leave requests exported');
  };

  const handleSubmitRequest = () => {
    const emp = psEmployees.find(e => e.id === form.employeeId) || psEmployees[0];
    const fromDate = new Date(form.from);
    const toDate = new Date(form.to);
    const diffDays = Math.max(1, Math.round((toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24)) + 1);
    const newReq = {
      id: `l${String(requests.length + 1).padStart(3, '0')}`,
      employeeId: emp.id,
      employeeName: emp.name,
      type: form.type,
      from: form.from,
      to: form.to,
      days: Number.isNaN(diffDays) ? 1 : diffDays,
      reason: form.reason.trim() || 'Personal leave',
      status: 'pending',
      appliedOn: '2026-11-29',
    };
    setRequests(prev => [newReq, ...prev]);
    toast.success('Leave request submitted');
    setShowModal(false);
    setForm(f => ({ ...f, reason: '' }));
  };

  const handleAdjustDays = (id: string) => {
    setLeaveTypes(prev =>
      prev.map(lt => (lt.id === id ? { ...lt, daysAllowed: lt.daysAllowed + 1 } : lt))
    );
    toast.success('Leave allowance updated');
  };

  return (
    <PSLayout pageTitle="Leave Management">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Leave Management</h1>
          <p className="ps-page-subtitle">Track, approve and manage employee leave requests</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary" onClick={handleExport}><Download size={14} /> Export</button>
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>+ Add Request</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Requests', value: counts.all, color: 'blue', icon: Calendar },
          { label: 'Pending', value: counts.pending, color: 'amber', icon: Clock },
          { label: 'Approved', value: counts.approved, color: 'emerald', icon: CheckCircle },
          { label: 'Rejected', value: counts.rejected, color: 'rose', icon: XCircle },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><s.icon size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="ps-tabs">
        {(['requests', 'leave-types', 'balance'] as const).map(tab => (
          <button key={tab} className={`ps-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab === 'requests' ? 'Leave Requests' : tab === 'leave-types' ? 'Leave Types' : 'Leave Balances'}
          </button>
        ))}
      </div>

      {activeTab === 'requests' && (
        <>
          <div className="ps-filter-bar">
            {(['all', 'pending', 'approved', 'rejected'] as const).map(s => (
              <button key={s} className={`ps-btn ps-btn-sm ${filter === s ? 'ps-btn-primary' : 'ps-btn-secondary'}`}
                onClick={() => setFilter(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)} {s !== 'all' ? `(${counts[s]})` : `(${counts.all})`}
              </button>
            ))}
          </div>

          <div className="ps-table-wrap">
            <table className="ps-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Days</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(leave => (
                  <tr key={leave.id}>
                    <td style={{ fontWeight: 600 }}>{leave.employeeName}</td>
                    <td>{leave.type}</td>
                    <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{leave.from}</td>
                    <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{leave.to}</td>
                    <td><span className="ps-badge ps-badge-indigo">{leave.days}d</span></td>
                    <td style={{ maxWidth: 200 }}>
                      <span style={{ fontSize: 12, color: 'var(--ps-text-secondary)' }}>{leave.reason}</span>
                    </td>
                    <td><span className={`ps-badge ${statusBadge(leave.status)}`}>{leave.status}</span></td>
                    <td>
                      {leave.status === 'pending' && (
                        <div className="ps-table-actions">
                          <button className="ps-btn ps-btn-sm ps-btn-primary" onClick={() => handleAction(leave.id, 'approved')}>Approve</button>
                          <button className="ps-btn ps-btn-sm ps-btn-danger" onClick={() => handleAction(leave.id, 'rejected')}>Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'leave-types' && (
        <div className="ps-grid-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
          {leaveTypes.map(lt => (
            <div key={lt.id} className="ps-card">
              <div className="ps-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className={`ps-badge ps-badge-${lt.color}`}>{lt.name}</span>
                  <button className="ps-btn ps-btn-ghost ps-btn-sm" title="Increase allowance by 1 day" onClick={() => handleAdjustDays(lt.id)}>
                    +1d
                  </button>
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--ps-text)' }}>{lt.daysAllowed}</div>
                <div style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>days allowed per year</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'balance' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Annual Leave</th>
                <th>Sick Leave</th>
                <th>Emergency Leave</th>
                <th>Used</th>
                <th>Remaining</th>
              </tr>
            </thead>
            <tbody>
              {['Zain Ali', 'Sara Baig', 'Ahmed Raza', 'Nida Khan', 'Ali Hussain'].map((name, i) => (
                <tr key={name}>
                  <td style={{ fontWeight: 600 }}>{name}</td>
                  <td>20 days</td>
                  <td>10 days</td>
                  <td>5 days</td>
                  <td><span className="ps-badge ps-badge-rose">{4 + i * 2} days</span></td>
                  <td><span className="ps-badge ps-badge-emerald">{31 - i * 2} days</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">New Leave Request</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Employee *</label>
                  <select className="ps-select" value={form.employeeId} onChange={e => setForm(f => ({ ...f, employeeId: e.target.value }))}>
                    {psEmployees.map(emp => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Leave Type *</label>
                  <select className="ps-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                    {leaveTypes.map(lt => <option key={lt.id} value={lt.name}>{lt.name}</option>)}
                  </select>
                </div>
                <div className="ps-form-grid">
                  <div className="ps-form-group">
                    <label className="ps-label">From Date *</label>
                    <input className="ps-input" type="date" value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))} />
                  </div>
                  <div className="ps-form-group">
                    <label className="ps-label">To Date *</label>
                    <input className="ps-input" type="date" value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))} />
                  </div>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Reason</label>
                  <textarea className="ps-textarea" placeholder="Reason for leave…" value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleSubmitRequest}>Submit Request</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

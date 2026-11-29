import React, { useState } from 'react';
import { Plus, Download, Eye, CheckCircle, XCircle } from 'lucide-react';
import { psExpenses } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function ExpenseManagementPage() {
  const [showModal, setShowModal] = useState(false);
  const totalExpenses = psExpenses.reduce((s, e) => s + e.amount, 0);
  const approved = psExpenses.filter(e => e.status === 'approved');
  const pending = psExpenses.filter(e => e.status === 'pending');

  const statusBadge = (s: string) => {
    if (s === 'approved') return 'ps-badge-emerald';
    if (s === 'pending') return 'ps-badge-amber';
    return 'ps-badge-rose';
  };

  const categoryColors: Record<string, string> = {
    Travel: 'ps-badge-blue',
    Equipment: 'ps-badge-violet',
    Entertainment: 'ps-badge-teal',
    Training: 'ps-badge-indigo',
    Software: 'ps-badge-rose',
  };

  return (
    <PSLayout pageTitle="Expenses">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Expense Management</h1>
          <p className="ps-page-subtitle">Track, approve and manage employee expense claims</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary"><Download size={14} /> Export</button>
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}><Plus size={14} /> Submit Expense</button>
        </div>
      </div>

      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Claims', value: `₨${(totalExpenses / 1000).toFixed(0)}K`, color: 'blue' },
          { label: 'Approved', value: `₨${(approved.reduce((s, e) => s + e.amount, 0) / 1000).toFixed(0)}K`, color: 'emerald' },
          { label: 'Pending Review', value: pending.length, color: 'amber' },
          { label: 'Rejected', value: psExpenses.filter(e => e.status === 'rejected').length, color: 'rose' },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><CheckCircle size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="ps-table-wrap">
        <table className="ps-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Category</th>
              <th>Amount (₨)</th>
              <th>Description</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {psExpenses.map(exp => (
              <tr key={exp.id}>
                <td style={{ fontWeight: 600 }}>{exp.employeeName}</td>
                <td><span className={`ps-badge ${categoryColors[exp.category] || 'ps-badge-slate'}`}>{exp.category}</span></td>
                <td style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{exp.amount.toLocaleString()}</td>
                <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 12 }}>{exp.description}</td>
                <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{exp.submittedOn}</td>
                <td><span className={`ps-badge ${statusBadge(exp.status)}`}>{exp.status}</span></td>
                <td>
                  <div className="ps-table-actions">
                    <button className="ps-btn ps-btn-sm ps-btn-secondary"><Eye size={12} /></button>
                    {exp.status === 'pending' && (
                      <>
                        <button className="ps-btn ps-btn-sm ps-btn-primary"><CheckCircle size={12} /></button>
                        <button className="ps-btn ps-btn-sm ps-btn-danger"><XCircle size={12} /></button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ps-pagination">
          <span>Showing {psExpenses.length} expense claims</span>
        </div>
      </div>

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Submit Expense Claim</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Category *</label>
                  <select className="ps-select">
                    {Object.keys(categoryColors).map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Amount (₨) *</label>
                  <input className="ps-input" type="number" placeholder="e.g. 15000" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Date of Expense *</label>
                  <input className="ps-input" type="date" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Description *</label>
                  <textarea className="ps-textarea" placeholder="Describe the expense…" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Attach Receipt</label>
                  <input className="ps-input" type="file" accept=".pdf,.jpg,.png" />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(false)}>Submit Claim</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

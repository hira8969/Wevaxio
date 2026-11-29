import React, { useState } from 'react';
import { Plus, Download, Eye, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { psExpenses, psCurrentUser } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';
import { downloadCsv } from '../utils/exportCsv';

type ExpenseItem = typeof psExpenses[number];

export function ExpenseManagementPage() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(psExpenses);
  const [showModal, setShowModal] = useState(false);
  const [viewing, setViewing] = useState<ExpenseItem | null>(null);
  const [form, setForm] = useState({ category: 'Travel', amount: '', date: '2026-11-29', description: '' });

  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const approved = expenses.filter(e => e.status === 'approved');
  const pending = expenses.filter(e => e.status === 'pending');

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

  const handleAction = (id: string, status: 'approved' | 'rejected') => {
    setExpenses(prev => prev.map(e => (e.id === id ? { ...e, status } : e)));
    toast.success(`Expense claim ${status}`);
  };

  const handleExport = () => {
    downloadCsv(
      'expense-claims.csv',
      ['Employee', 'Category', 'Amount', 'Description', 'Submitted', 'Status'],
      expenses.map(e => [e.employeeName, e.category, e.amount, e.description, e.submittedOn, e.status])
    );
    toast.success('Expense claims exported');
  };

  const handleSubmit = () => {
    if (!form.amount || !form.description.trim()) return;
    const newExp: ExpenseItem = {
      id: `x${String(expenses.length + 1).padStart(3, '0')}`,
      employeeId: psCurrentUser.id,
      employeeName: psCurrentUser.name,
      category: form.category,
      amount: Number(form.amount) || 0,
      description: form.description.trim(),
      submittedOn: form.date,
      status: 'pending',
    };
    setExpenses(prev => [newExp, ...prev]);
    toast.success('Expense claim submitted');
    setShowModal(false);
    setForm({ category: 'Travel', amount: '', date: '2026-11-29', description: '' });
  };

  return (
    <PSLayout pageTitle="Expenses">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Expense Management</h1>
          <p className="ps-page-subtitle">Track, approve and manage employee expense claims</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary" onClick={handleExport}><Download size={14} /> Export</button>
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}><Plus size={14} /> Submit Expense</button>
        </div>
      </div>

      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Claims', value: `₨${(totalExpenses / 1000).toFixed(0)}K`, color: 'blue' },
          { label: 'Approved', value: `₨${(approved.reduce((s, e) => s + e.amount, 0) / 1000).toFixed(0)}K`, color: 'emerald' },
          { label: 'Pending Review', value: pending.length, color: 'amber' },
          { label: 'Rejected', value: expenses.filter(e => e.status === 'rejected').length, color: 'rose' },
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
            {expenses.map(exp => (
              <tr key={exp.id}>
                <td style={{ fontWeight: 600 }}>{exp.employeeName}</td>
                <td><span className={`ps-badge ${categoryColors[exp.category] || 'ps-badge-slate'}`}>{exp.category}</span></td>
                <td style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{exp.amount.toLocaleString()}</td>
                <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 12 }}>{exp.description}</td>
                <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{exp.submittedOn}</td>
                <td><span className={`ps-badge ${statusBadge(exp.status)}`}>{exp.status}</span></td>
                <td>
                  <div className="ps-table-actions">
                    <button className="ps-btn ps-btn-sm ps-btn-secondary" title="View Claim" onClick={() => setViewing(exp)}><Eye size={12} /></button>
                    {exp.status === 'pending' && (
                      <>
                        <button className="ps-btn ps-btn-sm ps-btn-primary" title="Approve" onClick={() => handleAction(exp.id, 'approved')}><CheckCircle size={12} /></button>
                        <button className="ps-btn ps-btn-sm ps-btn-danger" title="Reject" onClick={() => handleAction(exp.id, 'rejected')}><XCircle size={12} /></button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ps-pagination">
          <span>Showing {expenses.length} expense claims</span>
        </div>
      </div>

      {viewing && (
        <div className="ps-modal-overlay" onClick={() => setViewing(null)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Expense Claim Details</div>
              <button className="ps-icon-btn" onClick={() => setViewing(null)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Employee</span><strong>{viewing.employeeName}</strong></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Category</span><span>{viewing.category}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Amount</span><strong>₨{viewing.amount.toLocaleString()}</strong></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Submitted On</span><span>{viewing.submittedOn}</span></div>
              <div>
                <div className="ps-text-muted" style={{ marginBottom: 4 }}>Description</div>
                <div style={{ fontSize: 13 }}>{viewing.description}</div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setViewing(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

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
                  <select className="ps-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {Object.keys(categoryColors).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Amount (₨) *</label>
                  <input className="ps-input" type="number" placeholder="e.g. 15000" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Date of Expense *</label>
                  <input className="ps-input" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Description *</label>
                  <textarea className="ps-textarea" placeholder="Describe the expense…" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleSubmit}>Submit Claim</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

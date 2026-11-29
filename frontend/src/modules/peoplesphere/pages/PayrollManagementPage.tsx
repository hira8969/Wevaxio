import React, { useState } from 'react';
import { DollarSign, Download, Send, Eye } from 'lucide-react';
import { psPayroll } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function PayrollManagementPage() {
  const [activeTab, setActiveTab] = useState('payroll');
  const totalNet = psPayroll.reduce((s, p) => s + p.net, 0);
  const paid = psPayroll.filter(p => p.status === 'paid');
  const pending = psPayroll.filter(p => p.status !== 'paid');

  const statusBadge = (s: string) => {
    if (s === 'paid') return 'ps-badge-emerald';
    if (s === 'processing') return 'ps-badge-blue';
    return 'ps-badge-amber';
  };

  return (
    <PSLayout pageTitle="Payroll">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Payroll Management</h1>
          <p className="ps-page-subtitle">November 2026 payroll – {psPayroll.length} employees</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary"><Download size={14} /> Export Payslips</button>
          <button className="ps-btn ps-btn-primary"><Send size={14} /> Run Payroll</button>
        </div>
      </div>

      {/* Stats */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Payroll', value: `₨${(totalNet / 1000000).toFixed(2)}M`, color: 'blue' },
          { label: 'Paid', value: paid.length, color: 'emerald' },
          { label: 'Processing / Pending', value: pending.length, color: 'amber' },
          { label: 'Avg Salary', value: `₨${((totalNet / psPayroll.length) / 1000).toFixed(0)}K`, color: 'violet' },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><DollarSign size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="ps-tabs">
        {['payroll', 'payslips'].map(tab => (
          <button key={tab} className={`ps-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab === 'payroll' ? 'November 2026 Payroll' : 'Payslip History'}
          </button>
        ))}
      </div>

      <div className="ps-table-wrap">
        <table className="ps-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Basic (₨)</th>
              <th>Allowances (₨)</th>
              <th>Deductions (₨)</th>
              <th>Net Pay (₨)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {psPayroll.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td style={{ color: 'var(--ps-text-muted)' }}>{p.department}</td>
                <td style={{ fontVariantNumeric: 'tabular-nums' }}>{p.basic.toLocaleString()}</td>
                <td style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--ps-emerald)' }}>+{p.allowances.toLocaleString()}</td>
                <td style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--ps-rose)' }}>-{p.deductions.toLocaleString()}</td>
                <td style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>{p.net.toLocaleString()}</td>
                <td><span className={`ps-badge ${statusBadge(p.status)}`}>{p.status}</span></td>
                <td>
                  <div className="ps-table-actions">
                    <button className="ps-btn ps-btn-sm ps-btn-secondary"><Eye size={12} /> View</button>
                    <button className="ps-btn ps-btn-sm ps-btn-ghost"><Download size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ps-pagination">
          <span>Total net payroll: <strong>₨{totalNet.toLocaleString()}</strong></span>
          <div className="ps-pagination-pages">
            <button className="ps-page-num active">1</button>
          </div>
        </div>
      </div>
    </PSLayout>
  );
}

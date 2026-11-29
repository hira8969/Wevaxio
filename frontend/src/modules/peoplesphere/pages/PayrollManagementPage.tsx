import React, { useState } from 'react';
import { DollarSign, Download, Send, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { psPayroll } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';
import { downloadCsv, downloadText } from '../utils/exportCsv';

type PayrollRow = typeof psPayroll[number];

export function PayrollManagementPage() {
  const [activeTab, setActiveTab] = useState<'payroll' | 'payslips'>('payroll');
  const [payroll, setPayroll] = useState<PayrollRow[]>(psPayroll);
  const [viewingSlip, setViewingSlip] = useState<PayrollRow | null>(null);

  const totalNet = payroll.reduce((s, p) => s + p.net, 0);
  const paid = payroll.filter(p => p.status === 'paid');
  const pending = payroll.filter(p => p.status !== 'paid');

  const statusBadge = (s: string) => {
    if (s === 'paid') return 'ps-badge-emerald';
    if (s === 'processing') return 'ps-badge-blue';
    return 'ps-badge-amber';
  };

  const handleExportAll = () => {
    downloadCsv(
      'payroll-november-2026.csv',
      ['Employee', 'Department', 'Basic', 'Allowances', 'Deductions', 'Net Pay', 'Status', 'Month'],
      payroll.map(p => [p.name, p.department, p.basic, p.allowances, p.deductions, p.net, p.status, p.month])
    );
    toast.success('Payroll CSV exported');
  };

  const handleRunPayroll = () => {
    if (pending.length === 0) {
      toast.info('All payroll entries are already paid');
      return;
    }
    setPayroll(prev =>
      prev.map(p => (p.status !== 'paid' ? { ...p, status: 'paid', paidOn: '2026-11-30' } : p))
    );
    toast.success(`Processed payroll for ${pending.length} employee(s)`);
  };

  const handleDownloadSlip = (p: PayrollRow) => {
    downloadText(
      `payslip-${p.name.toLowerCase().replace(/\s+/g, '-')}-nov-2026.txt`,
      `WEVAXIO PEOPLESPHERE - PAYSLIP\n` +
      `==============================\n` +
      `Employee: ${p.name}\n` +
      `Department: ${p.department}\n` +
      `Month: ${p.month}\n` +
      `Basic Salary: PKR ${p.basic.toLocaleString()}\n` +
      `Allowances:   PKR ${p.allowances.toLocaleString()}\n` +
      `Deductions:   PKR ${p.deductions.toLocaleString()}\n` +
      `Net Pay:      PKR ${p.net.toLocaleString()}\n` +
      `Status:       ${p.status.toUpperCase()}\n`
    );
    toast.success(`Downloaded payslip for ${p.name}`);
  };

  return (
    <PSLayout pageTitle="Payroll">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Payroll Management</h1>
          <p className="ps-page-subtitle">November 2026 payroll – {payroll.length} employees</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary" onClick={handleExportAll}><Download size={14} /> Export Payslips</button>
          <button className="ps-btn ps-btn-primary" onClick={handleRunPayroll}><Send size={14} /> Run Payroll</button>
        </div>
      </div>

      {/* Stats */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Payroll', value: `₨${(totalNet / 1000000).toFixed(2)}M`, color: 'blue' },
          { label: 'Paid', value: paid.length, color: 'emerald' },
          { label: 'Processing / Pending', value: pending.length, color: 'amber' },
          { label: 'Avg Salary', value: `₨${((totalNet / payroll.length) / 1000).toFixed(0)}K`, color: 'violet' },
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
        {(['payroll', 'payslips'] as const).map(tab => (
          <button key={tab} className={`ps-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab === 'payroll' ? 'November 2026 Payroll' : 'Payslip History'}
          </button>
        ))}
      </div>

      {activeTab === 'payroll' ? (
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
              {payroll.map(p => (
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
                      <button className="ps-btn ps-btn-sm ps-btn-secondary" onClick={() => setViewingSlip(p)}><Eye size={12} /> View</button>
                      <button className="ps-btn ps-btn-sm ps-btn-ghost" title="Download Payslip" onClick={() => handleDownloadSlip(p)}><Download size={12} /></button>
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
      ) : (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Pay Period</th>
                <th>Employees Paid</th>
                <th>Total Disbursed</th>
                <th>Processed Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { period: 'November 2026', count: paid.length, total: paid.reduce((s, p) => s + p.net, 0), date: '2026-11-30' },
                { period: 'October 2026', count: 160, total: 10850000, date: '2026-10-31' },
                { period: 'September 2026', count: 156, total: 10520000, date: '2026-09-30' },
              ].map(row => (
                <tr key={row.period}>
                  <td style={{ fontWeight: 600 }}>{row.period}</td>
                  <td>{row.count}</td>
                  <td style={{ fontWeight: 700 }}>₨{row.total.toLocaleString()}</td>
                  <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{row.date}</td>
                  <td>
                    <button className="ps-btn ps-btn-sm ps-btn-secondary" onClick={handleExportAll}>
                      <Download size={12} /> Download CSV
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewingSlip && (
        <div className="ps-modal-overlay" onClick={() => setViewingSlip(null)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Payslip · {viewingSlip.month}</div>
              <button className="ps-icon-btn" onClick={() => setViewingSlip(null)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Employee</span><strong>{viewingSlip.name}</strong></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Department</span><span>{viewingSlip.department}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Basic Salary</span><span>₨{viewingSlip.basic.toLocaleString()}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Allowances</span><span style={{ color: 'var(--ps-emerald)' }}>+₨{viewingSlip.allowances.toLocaleString()}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Deductions</span><span style={{ color: 'var(--ps-rose)' }}>-₨{viewingSlip.deductions.toLocaleString()}</span></div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--ps-border)' }} />
              <div className="ps-flex ps-justify-between"><strong>Net Pay</strong><strong style={{ color: 'var(--ps-blue)', fontSize: 16 }}>₨{viewingSlip.net.toLocaleString()}</strong></div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setViewingSlip(null)}>Close</button>
              <button className="ps-btn ps-btn-primary" onClick={() => handleDownloadSlip(viewingSlip)}><Download size={14} /> Download</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

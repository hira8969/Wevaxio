import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Mail, Phone, Building2, Calendar, Clock,
  DollarSign, Award, Receipt, Briefcase, MapPin, ShieldCheck
} from 'lucide-react';
import {
  psEmployees, psLeaveRequests, psPayroll,
  psPerformanceReviews, psExpenses
} from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type ProfileTab = 'overview' | 'leave' | 'payroll' | 'performance' | 'expenses';

export function EmployeeProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');

  const employee = psEmployees.find(e => e.id === id) ?? psEmployees[0];
  const empLeaves = psLeaveRequests.filter(l => l.employeeId === employee.id);
  const empPayroll = psPayroll.filter(p => p.employeeId === employee.id);
  const empReviews = psPerformanceReviews.filter(r => r.employeeId === employee.id);
  const empExpenses = psExpenses.filter(x => x.employeeId === employee.id);

  const statusBadge = (s: string) => {
    if (s === 'active' || s === 'approved' || s === 'paid' || s === 'completed') return 'ps-badge-emerald';
    if (s === 'on-leave' || s === 'pending' || s === 'processing') return 'ps-badge-amber';
    if (s === 'rejected') return 'ps-badge-rose';
    return 'ps-badge-slate';
  };

  return (
    <PSLayout pageTitle={`Profile · ${employee.name}`}>
      <div className="ps-page-header">
        <div className="ps-flex ps-items-center ps-gap-3">
          <button
            className="ps-btn ps-btn-secondary ps-btn-sm"
            onClick={() => navigate('/peoplesphere/employees')}
          >
            <ArrowLeft size={14} /> Back to Employees
          </button>
          <div>
            <h1 className="ps-page-title">Employee Profile</h1>
            <p className="ps-page-subtitle">{employee.employeeId} · {employee.department}</p>
          </div>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="ps-card ps-mb-6">
        <div className="ps-card-body" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="ps-avatar" style={{ width: 64, height: 64, fontSize: 22 }}>
              {employee.avatar}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: 'var(--ps-text)' }}>{employee.name}</h2>
                <span className={`ps-badge ${statusBadge(employee.status)}`}>
                  {employee.status.replace('-', ' ')}
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--ps-text-secondary)', marginTop: 2 }}>
                {employee.designation} · {employee.department}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem', fontSize: 12, color: 'var(--ps-text-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Mail size={13} /> {employee.email}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Phone size={13} /> {employee.phone}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={13} /> Lahore HQ · Hybrid
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Join Date</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{employee.joinDate}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Shift</div>
              <div style={{ marginTop: 2 }}><span className="ps-badge ps-badge-indigo">{employee.shift}</span></div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Monthly Base</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ps-blue)', marginTop: 2 }}>
                ₨{employee.salary.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="ps-tabs ps-mb-4">
        <button className={`ps-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          Overview
        </button>
        <button className={`ps-tab ${activeTab === 'leave' ? 'active' : ''}`} onClick={() => setActiveTab('leave')}>
          Leave History ({empLeaves.length})
        </button>
        <button className={`ps-tab ${activeTab === 'payroll' ? 'active' : ''}`} onClick={() => setActiveTab('payroll')}>
          Payroll ({empPayroll.length})
        </button>
        <button className={`ps-tab ${activeTab === 'performance' ? 'active' : ''}`} onClick={() => setActiveTab('performance')}>
          Performance ({empReviews.length})
        </button>
        <button className={`ps-tab ${activeTab === 'expenses' ? 'active' : ''}`} onClick={() => setActiveTab('expenses')}>
          Expenses ({empExpenses.length})
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="ps-grid-2">
          <div className="ps-card">
            <div className="ps-card-header">
              <div className="ps-card-title">Employment Details</div>
              <Briefcase size={15} style={{ color: 'var(--ps-text-muted)' }} />
            </div>
            <div className="ps-card-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Employee ID</span>
                <span className="ps-font-semibold" style={{ fontFamily: 'monospace' }}>{employee.employeeId}</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Department</span>
                <span className="ps-font-semibold">{employee.department}</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Designation</span>
                <span className="ps-font-semibold">{employee.designation}</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Employment Type</span>
                <span className="ps-font-semibold">Full-time</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Assigned Shift</span>
                <span className="ps-badge ps-badge-indigo">{employee.shift}</span>
              </div>
            </div>
          </div>

          <div className="ps-card">
            <div className="ps-card-header">
              <div className="ps-card-title">Compensation & Access</div>
              <ShieldCheck size={15} style={{ color: 'var(--ps-text-muted)' }} />
            </div>
            <div className="ps-card-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Basic Salary</span>
                <span className="ps-font-semibold">₨{employee.salary.toLocaleString()} / mo</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Annual Leave Balance</span>
                <span className="ps-font-semibold">14 days remaining</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Sick Leave Balance</span>
                <span className="ps-font-semibold">8 days remaining</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Work Email</span>
                <span className="ps-font-semibold">{employee.email}</span>
              </div>
              <div className="ps-flex ps-justify-between">
                <span className="ps-text-muted">Contact Phone</span>
                <span className="ps-font-semibold">{employee.phone}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'leave' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {empLeaves.map(l => (
                <tr key={l.id}>
                  <td className="ps-font-semibold">{l.type}</td>
                  <td>{l.from}</td>
                  <td>{l.to}</td>
                  <td>{l.days}</td>
                  <td>{l.reason}</td>
                  <td><span className={`ps-badge ${statusBadge(l.status)}`}>{l.status}</span></td>
                </tr>
              ))}
              {empLeaves.length === 0 && (
                <tr><td colSpan={6}><div className="ps-empty"><div className="ps-empty-title">No leave requests</div></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'payroll' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Basic</th>
                <th>Allowances</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {empPayroll.map(p => (
                <tr key={p.id}>
                  <td className="ps-font-semibold">{p.month}</td>
                  <td>₨{p.basic.toLocaleString()}</td>
                  <td>₨{p.allowances.toLocaleString()}</td>
                  <td>₨{p.deductions.toLocaleString()}</td>
                  <td className="ps-font-bold">₨{p.net.toLocaleString()}</td>
                  <td><span className={`ps-badge ${statusBadge(p.status)}`}>{p.status}</span></td>
                </tr>
              ))}
              {empPayroll.length === 0 && (
                <tr><td colSpan={6}><div className="ps-empty"><div className="ps-empty-title">No payroll records</div></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'performance' && (
        <div className="ps-grid-2">
          {empReviews.map(r => (
            <div className="ps-card" key={r.id}>
              <div className="ps-card-header">
                <div>
                  <div className="ps-card-title">{r.period} Review</div>
                  <div className="ps-card-subtitle">Overall Score: {r.overall}/100</div>
                </div>
                <span className={`ps-badge ${statusBadge(r.status)}`}>{r.status}</span>
              </div>
              <div className="ps-card-body">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div><div className="ps-text-sm ps-text-muted">Goals</div><div className="ps-font-bold">{r.goals}%</div></div>
                  <div><div className="ps-text-sm ps-text-muted">Skills</div><div className="ps-font-bold">{r.skills}%</div></div>
                  <div><div className="ps-text-sm ps-text-muted">Attendance</div><div className="ps-font-bold">{r.attendance}%</div></div>
                </div>
                <p style={{ fontSize: 13, color: 'var(--ps-text-secondary)', margin: 0 }}>
                  {r.feedback || 'Evaluation pending completion.'}
                </p>
              </div>
            </div>
          ))}
          {empReviews.length === 0 && (
            <div className="ps-card"><div className="ps-empty"><div className="ps-empty-title">No performance reviews yet</div></div></div>
          )}
        </div>
      )}

      {activeTab === 'expenses' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {empExpenses.map(x => (
                <tr key={x.id}>
                  <td className="ps-font-semibold">{x.category}</td>
                  <td>{x.description}</td>
                  <td>₨{x.amount.toLocaleString()}</td>
                  <td>{x.submittedOn}</td>
                  <td><span className={`ps-badge ${statusBadge(x.status)}`}>{x.status}</span></td>
                </tr>
              ))}
              {empExpenses.length === 0 && (
                <tr><td colSpan={5}><div className="ps-empty"><div className="ps-empty-title">No expense claims</div></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </PSLayout>
  );
}

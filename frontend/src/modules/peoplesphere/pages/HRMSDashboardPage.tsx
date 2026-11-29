import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import {
  Users, TrendingUp, Briefcase, Calendar,
  DollarSign, Clock, FileText, ChevronRight,
  ArrowUpRight, ArrowDownRight, Award, AlertCircle
} from 'lucide-react';
import {
  psDashboardStats, psMonthlyHeadcount, psPayrollTrend,
  psDeptDistribution, psLeaveRequests, psAnnouncements, psEmployees
} from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

function StatCard({ icon: Icon, label, value, change, changeType, color }: {
  icon: any; label: string; value: string | number; change: string; changeType: 'up' | 'down' | 'neutral'; color: string;
}) {
  return (
    <div className="ps-stat-card">
      <div className={`ps-stat-icon ${color}`}>
        <Icon size={20} />
      </div>
      <div className="ps-stat-info">
        <div className="ps-stat-label">{label}</div>
        <div className="ps-stat-value">{value}</div>
        <div className={`ps-stat-change ${changeType}`}>
          {changeType === 'up' && <ArrowUpRight size={12} />}
          {changeType === 'down' && <ArrowDownRight size={12} />}
          {change}
        </div>
      </div>
    </div>
  );
}

const DEPT_COLORS = ['#2563eb', '#7c3aed', '#059669', '#d97706', '#0891b2', '#e11d48', '#4f46e5', '#64748b'];

export function HRMSDashboardPage() {
  const navigate = useNavigate();
  const stats = psDashboardStats;
  const [leaves, setLeaves] = useState(psLeaveRequests);
  const pendingLeaves = leaves.filter(l => l.status === 'pending');
  const recentEmployees = psEmployees.slice(0, 5);

  const handleLeaveAction = (id: string, status: 'approved' | 'rejected') => {
    setLeaves(prev => prev.map(l => (l.id === id ? { ...l, status } : l)));
    toast.success(`Leave request ${status}`);
  };

  return (
    <PSLayout pageTitle="Dashboard">
      {/* Page Header */}
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">HRMS Dashboard</h1>
          <p className="ps-page-subtitle">Welcome back, Hira. Here's what's happening today.</p>
        </div>
        <div className="ps-page-actions">
          <span className="ps-badge ps-badge-emerald">
            <span style={{ width: 6, height: 6, background: 'currentColor', borderRadius: '50%' }}></span>
            System Healthy
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="ps-stat-grid ps-mb-6">
        <StatCard icon={Users} label="Total Employees" value={stats.totalEmployees}
          change={`+${stats.newThisMonth} this month`} changeType="up" color="blue" />
        <StatCard icon={Briefcase} label="Open Positions" value={stats.openPositions}
          change="4 jobs active" changeType="neutral" color="violet" />
        <StatCard icon={Calendar} label="Pending Leaves" value={stats.pendingLeaves}
          change="Requires approval" changeType="neutral" color="amber" />
        <StatCard icon={DollarSign} label="Nov Payroll" value={`₨${(stats.totalPayroll / 1000000).toFixed(2)}M`}
          change="+2.1% vs last month" changeType="up" color="emerald" />
        <StatCard icon={Clock} label="Avg Attendance" value={`${stats.avgAttendance}%`}
          change="+0.4% vs last month" changeType="up" color="teal" />
        <StatCard icon={FileText} label="Pending Expenses" value={stats.pendingExpenses}
          change="₨1.1L awaiting" changeType="neutral" color="indigo" />
        <StatCard icon={TrendingUp} label="Upcoming Reviews" value={stats.upcomingReviews}
          change="Due Dec 15" changeType="neutral" color="rose" />
        <StatCard icon={Award} label="Avg Performance" value="88/100"
          change="+3 pts vs Q2" changeType="up" color="violet" />
      </div>

      {/* Charts Row */}
      <div className="ps-grid-2 ps-mb-6" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Headcount Trend */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div>
              <div className="ps-card-title">Headcount Trend</div>
              <div className="ps-card-subtitle">Last 6 months</div>
            </div>
          </div>
          <div className="ps-card-body">
            <div className="ps-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={psMonthlyHeadcount} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="headcountGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[135, 165]} />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }} />
                  <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2}
                    fill="url(#headcountGrad)" name="Employees" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div>
              <div className="ps-card-title">Department Distribution</div>
              <div className="ps-card-subtitle">By headcount</div>
            </div>
          </div>
          <div className="ps-card-body">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: 140, height: 140, flexShrink: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={psDeptDistribution} dataKey="count" nameKey="dept"
                      cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2}>
                      {psDeptDistribution.map((_, i) => (
                        <Cell key={i} fill={DEPT_COLORS[i % DEPT_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                {psDeptDistribution.slice(0, 6).map((d, i) => (
                  <div key={d.dept} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: DEPT_COLORS[i], flexShrink: 0 }}></span>
                    <span style={{ fontSize: 11, color: 'var(--ps-text-secondary)', flex: 1 }}>{d.dept}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ps-text)' }}>{d.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payroll Trend */}
      <div className="ps-card ps-mb-6">
        <div className="ps-card-header">
          <div>
            <div className="ps-card-title">Payroll Trend (₨)</div>
            <div className="ps-card-subtitle">Monthly payroll expenditure – last 6 months</div>
          </div>
        </div>
        <div className="ps-card-body">
          <div className="ps-chart-container" style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={psPayrollTrend} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false}
                  tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }}
                  formatter={(v) => [`₨${Number(v ?? 0).toLocaleString()}`, 'Payroll']} />
                <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} name="Payroll" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="ps-grid-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Pending Leaves */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Pending Leave Requests</div>
            <span className="ps-badge ps-badge-amber">{pendingLeaves.length} pending</span>
          </div>
          <div className="ps-card-body" style={{ padding: 0 }}>
            {pendingLeaves.length === 0 ? (
              <div className="ps-empty" style={{ padding: '2rem' }}>
                <div className="ps-empty-title">No pending requests</div>
              </div>
            ) : (
              pendingLeaves.map(leave => (
                <div key={leave.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--ps-border)'
                }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ps-text)' }}>{leave.employeeName}</div>
                    <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{leave.type} · {leave.days} day{leave.days > 1 ? 's' : ''}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    <button className="ps-btn ps-btn-sm ps-btn-primary" onClick={() => handleLeaveAction(leave.id, 'approved')}>Approve</button>
                    <button className="ps-btn ps-btn-sm ps-btn-secondary" onClick={() => handleLeaveAction(leave.id, 'rejected')}>Reject</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Employees */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Recent Employees</div>
            <button className="ps-btn ps-btn-ghost ps-btn-sm" onClick={() => navigate('/peoplesphere/employees')}>View All <ChevronRight size={12} /></button>
          </div>
          <div className="ps-card-body" style={{ padding: 0 }}>
            {recentEmployees.map(emp => (
              <div
                key={emp.id}
                onClick={() => navigate(`/peoplesphere/employees/${emp.id}`)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.625rem 1.25rem', borderBottom: '1px solid var(--ps-border)',
                  cursor: 'pointer'
                }}
              >
                <div className="ps-avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{emp.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ps-text)' }}>{emp.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{emp.designation}</div>
                </div>
                <span className={`ps-badge ${emp.status === 'active' ? 'ps-badge-emerald' : emp.status === 'on-leave' ? 'ps-badge-amber' : 'ps-badge-slate'}`}>
                  {emp.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PSLayout>
  );
}

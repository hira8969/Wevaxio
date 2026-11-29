import React from 'react';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { toast } from 'sonner';
import { psPayrollTrend, psDeptDistribution } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';
import { downloadCsv } from '../utils/exportCsv';

const COLORS = ['#2563eb', '#7c3aed', '#059669', '#d97706', '#0891b2', '#e11d48', '#4f46e5', '#64748b'];

export function ReportsAnalyticsPage() {
  const leaveByType = [
    { type: 'Annual', count: 8 },
    { type: 'Sick', count: 4 },
    { type: 'Emergency', count: 2 },
    { type: 'Medical', count: 1 },
  ];

  const attendanceTrend = [
    { month: 'Jun', rate: 92.1 },
    { month: 'Jul', rate: 91.8 },
    { month: 'Aug', rate: 93.5 },
    { month: 'Sep', rate: 92.9 },
    { month: 'Oct', rate: 94.0 },
    { month: 'Nov', rate: 94.2 },
  ];

  return (
    <PSLayout pageTitle="Reports & Analytics">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Reports & Analytics</h1>
          <p className="ps-page-subtitle">Company-wide HR insights and analytics</p>
        </div>
        <div className="ps-page-actions">
          <button
            className="ps-btn ps-btn-secondary"
            onClick={() => { toast.info('Opening print/PDF dialog…'); window.print(); }}
          >
            Export PDF
          </button>
          <button
            className="ps-btn ps-btn-secondary"
            onClick={() => {
              downloadCsv(
                'hr-analytics-report.csv',
                ['Department', 'Headcount', 'Avg Attendance', 'Open Positions', 'Avg Performance', 'Budget Utilized'],
                psDeptDistribution.map((d, i) => [
                  d.dept,
                  d.count,
                  `${(90 + (i * 3) % 8).toFixed(1)}%`,
                  i % 3 === 0 ? 1 : 0,
                  `${80 + (i * 5) % 15}%`,
                  `${(60 + (i * 7) % 35).toFixed(0)}%`,
                ])
              );
              toast.success('Analytics Excel/CSV exported');
            }}
          >
            Export Excel
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Headcount Growth', value: '+12.7%', sub: 'YoY', color: 'emerald' },
          { label: 'Attrition Rate', value: '4.2%', sub: 'Last 12 months', color: 'rose' },
          { label: 'Avg Time-to-Hire', value: '18 days', sub: 'Open to offer', color: 'blue' },
          { label: 'Employee NPS', value: '72', sub: 'eNPS Score', color: 'violet' },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div style={{ flex: 1 }}>
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value" style={{ color: s.color === 'emerald' ? 'var(--ps-emerald)' : s.color === 'rose' ? 'var(--ps-rose)' : s.color === 'violet' ? 'var(--ps-violet)' : 'var(--ps-blue)' }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="ps-grid-2 ps-mb-6" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Attendance Trend */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Attendance Rate Trend</div>
          </div>
          <div className="ps-card-body">
            <div className="ps-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={attendanceTrend} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[88, 97]} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }} formatter={(v) => [`${v ?? 0}%`, 'Attendance']} />
                  <Area type="monotone" dataKey="rate" stroke="#059669" strokeWidth={2} fill="url(#attGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Leave by Type */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Leave Requests by Type</div>
          </div>
          <div className="ps-card-body">
            <div className="ps-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leaveByType} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="type" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }} />
                  <Bar dataKey="count" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Requests" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Payroll Trend */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Monthly Payroll (₨)</div>
          </div>
          <div className="ps-card-body">
            <div className="ps-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={psPayrollTrend} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }} formatter={(v) => [`₨${Number(v ?? 0).toLocaleString()}`, 'Payroll']} />
                  <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Headcount by Department</div>
          </div>
          <div className="ps-card-body">
            <div className="ps-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={psDeptDistribution} layout="vertical" margin={{ top: 5, right: 10, bottom: 5, left: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="dept" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 8 }} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {psDeptDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="ps-card">
        <div className="ps-card-header">
          <div className="ps-card-title">Department Summary Report</div>
        </div>
        <div className="ps-table-wrap" style={{ border: 'none', boxShadow: 'none' }}>
          <table className="ps-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Headcount</th>
                <th>Avg Attendance</th>
                <th>Open Positions</th>
                <th>Avg Performance</th>
                <th>Budget Utilized</th>
              </tr>
            </thead>
            <tbody>
              {psDeptDistribution.map((d, i) => (
                <tr key={d.dept}>
                  <td style={{ fontWeight: 600 }}>{d.dept}</td>
                  <td>{d.count}</td>
                  <td>{(90 + (i * 3) % 8).toFixed(1)}%</td>
                  <td>{i % 3 === 0 ? 1 : 0}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="ps-progress" style={{ width: 60 }}>
                        <div className="ps-progress-bar" style={{ width: `${80 + (i * 5) % 15}%` }}></div>
                      </div>
                      <span style={{ fontSize: 12 }}>{80 + (i * 5) % 15}%</span>
                    </div>
                  </td>
                  <td>{(60 + (i * 7) % 35).toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PSLayout>
  );
}

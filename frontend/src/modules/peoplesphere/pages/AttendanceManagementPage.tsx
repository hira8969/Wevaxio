import React, { useState } from 'react';
import { Clock, CheckSquare, XSquare } from 'lucide-react';
import { psEmployees, psAttendanceSummary } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function AttendanceManagementPage() {
  const [selectedDate] = useState('2026-11-29');

  const days = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1;
    const isWeekend = (d % 7 === 0) || (d % 7 === 6);
    const random = (d * 7) % 10;
    return {
      day: d,
      status: isWeekend ? 'weekend' : random < 7 ? 'present' : random < 9 ? 'absent' : 'leave',
    };
  });

  return (
    <PSLayout pageTitle="Attendance">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Attendance Management</h1>
          <p className="ps-page-subtitle">Today: {selectedDate} · Real-time attendance tracking</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary">Export Report</button>
          <button className="ps-btn ps-btn-primary">Mark Attendance</button>
        </div>
      </div>

      {/* Stats */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {[
          { label: "Present Today", value: psAttendanceSummary.today.present, color: 'emerald', icon: CheckSquare },
          { label: "Absent Today", value: psAttendanceSummary.today.absent, color: 'rose', icon: XSquare },
          { label: "On Leave", value: psAttendanceSummary.today.onLeave, color: 'amber', icon: Clock },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><s.icon size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
              <div className="ps-stat-change neutral">of {psAttendanceSummary.today.present + psAttendanceSummary.today.absent + psAttendanceSummary.today.onLeave} employees</div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar & Table Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '1.5rem' }}>
        {/* Monthly Calendar */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">November 2026</div>
          </div>
          <div className="ps-card-body">
            {/* Day Labels */}
            <div className="ps-calendar-grid" style={{ marginBottom: '0.5rem' }}>
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--ps-text-muted)', padding: '0.25rem' }}>{d}</div>
              ))}
            </div>
            {/* Offset for first day (Saturday = 6) */}
            <div className="ps-calendar-grid">
              {Array.from({ length: 6 }, (_, i) => <div key={`e${i}`}></div>)}
              {days.map(({ day, status }) => (
                <div key={day} className={`ps-cal-day ${status} ${day === 29 ? 'today' : ''}`}>{day}</div>
              ))}
            </div>
            {/* Legend */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {[
                { color: '#ecfdf5', text: '#059669', label: 'Present' },
                { color: '#fff1f2', text: '#e11d48', label: 'Absent' },
                { color: '#fffbeb', text: '#d97706', label: 'Leave' },
                { color: '#eff6ff', text: '#2563eb', label: 'Today' },
              ].map(l => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: 11 }}>
                  <div style={{ width: 10, height: 10, background: l.color, borderRadius: 2, border: `1px solid ${l.text}30` }}></div>
                  <span style={{ color: 'var(--ps-text-muted)' }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Attendance Table */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Today's Attendance Log</div>
          </div>
          <div className="ps-table-wrap" style={{ border: 'none', boxShadow: 'none' }}>
            <table className="ps-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Hours</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {psEmployees.slice(0, 8).map((emp, i) => {
                  const statuses = ['present', 'present', 'present', 'present', 'absent', 'present', 'on-leave', 'present'];
                  const st = statuses[i] || 'present';
                  const checkIn = st === 'present' ? `0${8 + (i % 2)}:${i % 2 === 0 ? '55' : '05'} AM` : '—';
                  const checkOut = st === 'present' ? `0${5 + (i % 2)}:${i % 2 === 0 ? '58' : '12'} PM` : '—';
                  const hours = st === 'present' ? `${8 + (i % 2)}h ${(i * 7) % 60}m` : '—';
                  return (
                    <tr key={emp.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div className="ps-avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{emp.avatar}</div>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{emp.name}</span>
                        </div>
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{checkIn}</td>
                      <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{checkOut}</td>
                      <td style={{ fontSize: 12, fontWeight: 600 }}>{hours}</td>
                      <td>
                        <span className={`ps-badge ${st === 'present' ? 'ps-badge-emerald' : st === 'absent' ? 'ps-badge-rose' : 'ps-badge-amber'}`}>
                          {st.replace('-', ' ')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PSLayout>
  );
}

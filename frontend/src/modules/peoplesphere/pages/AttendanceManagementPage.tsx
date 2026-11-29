import React, { useState } from 'react';
import { Clock, CheckSquare, XSquare } from 'lucide-react';
import { toast } from 'sonner';
import { psEmployees, psAttendanceSummary } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';
import { downloadCsv } from '../utils/exportCsv';

type AttStatus = 'present' | 'absent' | 'on-leave';

export function AttendanceManagementPage() {
  const [selectedDay, setSelectedDay] = useState(29);
  const [showModal, setShowModal] = useState(false);
  const [records, setRecords] = useState(() =>
    psEmployees.slice(0, 8).map((emp, i) => {
      const statuses: AttStatus[] = ['present', 'present', 'present', 'present', 'absent', 'present', 'on-leave', 'present'];
      const status = statuses[i] || 'present';
      return {
        id: emp.id,
        name: emp.name,
        avatar: emp.avatar,
        status,
        checkIn: status === 'present' ? `0${8 + (i % 2)}:${i % 2 === 0 ? '55' : '05'} AM` : '—',
        checkOut: status === 'present' ? `0${5 + (i % 2)}:${i % 2 === 0 ? '58' : '12'} PM` : '—',
        hours: status === 'present' ? `${8 + (i % 2)}h ${(i * 7) % 60}m` : '—',
      };
    })
  );

  const [markForm, setMarkForm] = useState<{ empId: string; status: AttStatus; checkIn: string; checkOut: string }>({
    empId: psEmployees[0].id,
    status: 'present',
    checkIn: '09:00 AM',
    checkOut: '06:00 PM',
  });

  const days = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1;
    const isWeekend = (d % 7 === 0) || (d % 7 === 6);
    const random = (d * 7) % 10;
    return {
      day: d,
      status: isWeekend ? 'weekend' : random < 7 ? 'present' : random < 9 ? 'absent' : 'leave',
    };
  });

  const handleExport = () => {
    downloadCsv(
      `attendance-2026-11-${String(selectedDay).padStart(2, '0')}.csv`,
      ['Employee', 'Check-in', 'Check-out', 'Hours', 'Status'],
      records.map(r => [r.name, r.checkIn, r.checkOut, r.hours, r.status])
    );
    toast.success('Attendance report exported');
  };

  const handleMarkSave = () => {
    setRecords(prev =>
      prev.map(r =>
        r.id === markForm.empId
          ? {
              ...r,
              status: markForm.status,
              checkIn: markForm.status === 'present' ? markForm.checkIn : '—',
              checkOut: markForm.status === 'present' ? markForm.checkOut : '—',
              hours: markForm.status === 'present' ? '9h 0m' : '—',
            }
          : r
      )
    );
    toast.success('Attendance updated');
    setShowModal(false);
  };

  const presentCount = psAttendanceSummary.today.present;
  const absentCount = psAttendanceSummary.today.absent;
  const leaveCount = psAttendanceSummary.today.onLeave;

  return (
    <PSLayout pageTitle="Attendance">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Attendance Management</h1>
          <p className="ps-page-subtitle">Selected Date: 2026-11-{String(selectedDay).padStart(2, '0')} · Real-time attendance tracking</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-secondary" onClick={handleExport}>Export Report</button>
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>Mark Attendance</button>
        </div>
      </div>

      {/* Stats */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {[
          { label: 'Present Today', value: presentCount, color: 'emerald', icon: CheckSquare },
          { label: 'Absent Today', value: absentCount, color: 'rose', icon: XSquare },
          { label: 'On Leave', value: leaveCount, color: 'amber', icon: Clock },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><s.icon size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
              <div className="ps-stat-change neutral">of {presentCount + absentCount + leaveCount} employees</div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar & Table Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {/* Monthly Calendar */}
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">November 2026</div>
          </div>
          <div className="ps-card-body">
            <div className="ps-calendar-grid" style={{ marginBottom: '0.5rem' }}>
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--ps-text-muted)', padding: '0.25rem' }}>{d}</div>
              ))}
            </div>
            <div className="ps-calendar-grid">
              {Array.from({ length: 6 }, (_, i) => <div key={`e${i}`}></div>)}
              {days.map(({ day, status }) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`ps-cal-day ${status} ${day === selectedDay ? 'today' : ''}`}
                  style={{ border: 'none', cursor: 'pointer' }}
                >
                  {day}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {[
                { color: '#ecfdf5', text: '#059669', label: 'Present' },
                { color: '#fff1f2', text: '#e11d48', label: 'Absent' },
                { color: '#fffbeb', text: '#d97706', label: 'Leave' },
                { color: '#eff6ff', text: '#2563eb', label: 'Selected' },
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
            <div className="ps-card-title">Attendance Log (Nov {selectedDay})</div>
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
                {records.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className="ps-avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{r.avatar}</div>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{r.checkIn}</td>
                    <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{r.checkOut}</td>
                    <td style={{ fontSize: 12, fontWeight: 600 }}>{r.hours}</td>
                    <td>
                      <span className={`ps-badge ${r.status === 'present' ? 'ps-badge-emerald' : r.status === 'absent' ? 'ps-badge-rose' : 'ps-badge-amber'}`}>
                        {r.status.replace('-', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Mark Attendance</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Employee *</label>
                  <select className="ps-select" value={markForm.empId} onChange={e => setMarkForm(f => ({ ...f, empId: e.target.value }))}>
                    {records.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Status *</label>
                  <select className="ps-select" value={markForm.status} onChange={e => setMarkForm(f => ({ ...f, status: e.target.value as AttStatus }))}>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                    <option value="on-leave">On Leave</option>
                  </select>
                </div>
                {markForm.status === 'present' && (
                  <div className="ps-form-grid">
                    <div className="ps-form-group">
                      <label className="ps-label">Check-in</label>
                      <input className="ps-input" value={markForm.checkIn} onChange={e => setMarkForm(f => ({ ...f, checkIn: e.target.value }))} />
                    </div>
                    <div className="ps-form-group">
                      <label className="ps-label">Check-out</label>
                      <input className="ps-input" value={markForm.checkOut} onChange={e => setMarkForm(f => ({ ...f, checkOut: e.target.value }))} />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleMarkSave}>Save Attendance</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

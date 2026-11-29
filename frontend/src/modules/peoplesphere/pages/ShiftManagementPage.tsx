import React, { useState } from 'react';
import { Plus, AlarmClock } from 'lucide-react';
import { psShifts, psEmployees } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function ShiftManagementPage() {
  const [showModal, setShowModal] = useState(false);

  const shiftColors = ['blue', 'violet', 'teal', 'emerald'] as const;

  return (
    <PSLayout pageTitle="Shifts">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Shift Management</h1>
          <p className="ps-page-subtitle">Manage work schedules and shift assignments</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={14} /> Add Shift
          </button>
        </div>
      </div>

      {/* Shift Cards */}
      <div className="ps-grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', marginBottom: '1.5rem' }}>
        {psShifts.map((shift, i) => (
          <div key={shift.id} className="ps-card">
            <div className="ps-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ps-text)', marginBottom: 2 }}>{shift.name} Shift</div>
                  <div style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{shift.days}</div>
                </div>
                <div className={`ps-stat-icon ${shiftColors[i % shiftColors.length]}`}>
                  <AlarmClock size={18} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem' }}>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Start</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ps-text)' }}>{shift.startTime}</div>
                </div>
                <div style={{ color: 'var(--ps-text-muted)', alignSelf: 'center' }}>→</div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>End</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ps-text)' }}>{shift.endTime}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`ps-badge ps-badge-${shiftColors[i % shiftColors.length]}`}>
                  {shift.employees} employees
                </span>
                <button className="ps-btn ps-btn-sm ps-btn-ghost">Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Employee Shift Assignment Table */}
      <div className="ps-card">
        <div className="ps-card-header">
          <div className="ps-card-title">Employee Shift Assignments</div>
        </div>
        <div className="ps-table-wrap" style={{ border: 'none', boxShadow: 'none' }}>
          <table className="ps-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Current Shift</th>
                <th>Shift Start</th>
                <th>Shift End</th>
                <th>Change Shift</th>
              </tr>
            </thead>
            <tbody>
              {psEmployees.map(emp => {
                const shift = psShifts.find(s => s.name === emp.shift) || psShifts[0];
                return (
                  <tr key={emp.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className="ps-avatar" style={{ width: 28, height: 28, fontSize: 10 }}>{emp.avatar}</div>
                        <span style={{ fontWeight: 600 }}>{emp.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--ps-text-muted)', fontSize: 12 }}>{emp.department}</td>
                    <td><span className="ps-badge ps-badge-indigo">{emp.shift}</span></td>
                    <td style={{ fontSize: 12 }}>{shift.startTime}</td>
                    <td style={{ fontSize: 12 }}>{shift.endTime}</td>
                    <td>
                      <select className="ps-select" style={{ padding: '0.3rem 2rem 0.3rem 0.5rem', fontSize: 12, width: 'auto' }}>
                        {psShifts.map(s => <option key={s.id} selected={s.name === emp.shift}>{s.name}</option>)}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Add New Shift</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Shift Name *</label>
                  <input className="ps-input" placeholder="e.g. Split Shift" />
                </div>
                <div className="ps-form-grid">
                  <div className="ps-form-group">
                    <label className="ps-label">Start Time *</label>
                    <input className="ps-input" type="time" />
                  </div>
                  <div className="ps-form-group">
                    <label className="ps-label">End Time *</label>
                    <input className="ps-input" type="time" />
                  </div>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Working Days</label>
                  <input className="ps-input" placeholder="e.g. Mon–Fri" />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(false)}>Create Shift</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

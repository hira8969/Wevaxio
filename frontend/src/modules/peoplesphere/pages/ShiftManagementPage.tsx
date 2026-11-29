import React, { useState } from 'react';
import { Plus, AlarmClock } from 'lucide-react';
import { toast } from 'sonner';
import { psShifts, psEmployees } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type ShiftItem = typeof psShifts[number];

export function ShiftManagementPage() {
  const [shifts, setShifts] = useState<ShiftItem[]>(psShifts);
  const [employees, setEmployees] = useState(psEmployees);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', startTime: '09:00', endTime: '17:00', days: 'Mon–Fri' });

  const shiftColors = ['blue', 'violet', 'teal', 'emerald'] as const;

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', startTime: '09:00', endTime: '17:00', days: 'Mon–Fri' });
    setShowModal(true);
  };

  const openEdit = (shift: ShiftItem) => {
    setEditingId(shift.id);
    setForm({ name: shift.name, startTime: shift.startTime, endTime: shift.endTime, days: shift.days });
    setShowModal(true);
  };

  const handleSaveShift = () => {
    if (!form.name.trim()) return;
    if (editingId) {
      setShifts(prev =>
        prev.map(s => s.id === editingId ? { ...s, name: form.name.trim(), startTime: form.startTime, endTime: form.endTime, days: form.days } : s)
      );
      toast.success('Shift updated');
    } else {
      setShifts(prev => [
        ...prev,
        { id: `s${prev.length + 1}`, name: form.name.trim(), startTime: form.startTime, endTime: form.endTime, employees: 0, days: form.days },
      ]);
      toast.success('New shift created');
    }
    setShowModal(false);
  };

  const handleEmployeeShiftChange = (empId: string, newShift: string) => {
    setEmployees(prev => prev.map(e => (e.id === empId ? { ...e, shift: newShift } : e)));
    toast.success(`Shift updated to ${newShift}`);
  };

  return (
    <PSLayout pageTitle="Shifts">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Shift Management</h1>
          <p className="ps-page-subtitle">Manage work schedules and shift assignments</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={openAdd}>
            <Plus size={14} /> Add Shift
          </button>
        </div>
      </div>

      {/* Shift Cards */}
      <div className="ps-grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', marginBottom: '1.5rem' }}>
        {shifts.map((shift, i) => (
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
                <button className="ps-btn ps-btn-sm ps-btn-ghost" onClick={() => openEdit(shift)}>Edit</button>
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
              {employees.map(emp => {
                const shift = shifts.find(s => s.name === emp.shift) || shifts[0];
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
                      <select
                        className="ps-select"
                        style={{ padding: '0.3rem 2rem 0.3rem 0.5rem', fontSize: 12, width: 'auto' }}
                        value={emp.shift}
                        onChange={e => handleEmployeeShiftChange(emp.id, e.target.value)}
                      >
                        {shifts.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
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
              <div className="ps-modal-title">{editingId ? 'Edit Shift' : 'Add New Shift'}</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Shift Name *</label>
                  <input className="ps-input" placeholder="e.g. Split" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div className="ps-form-grid">
                  <div className="ps-form-group">
                    <label className="ps-label">Start Time *</label>
                    <input className="ps-input" type="time" value={form.startTime} onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))} />
                  </div>
                  <div className="ps-form-group">
                    <label className="ps-label">End Time *</label>
                    <input className="ps-input" type="time" value={form.endTime} onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))} />
                  </div>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Working Days</label>
                  <input className="ps-input" placeholder="e.g. Mon–Fri" value={form.days} onChange={e => setForm(f => ({ ...f, days: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleSaveShift}>{editingId ? 'Save Shift' : 'Create Shift'}</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

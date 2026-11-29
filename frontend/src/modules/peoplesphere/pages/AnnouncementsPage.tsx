import React, { useState } from 'react';
import { Plus, Pin } from 'lucide-react';
import { toast } from 'sonner';
import { psAnnouncements, psCurrentUser } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type AnnouncementItem = typeof psAnnouncements[number];

export function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(psAnnouncements);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'General', priority: 'normal', content: '', pinned: false });

  const priorityBadge = (p: string) => p === 'high' ? 'ps-badge-rose' : 'ps-badge-slate';
  const categoryColors: Record<string, string> = {
    Payroll: 'ps-badge-emerald',
    Performance: 'ps-badge-violet',
    General: 'ps-badge-blue',
    Event: 'ps-badge-teal',
    Holiday: 'ps-badge-amber',
  };

  const handlePublish = () => {
    if (!form.title.trim() || !form.content.trim()) return;
    const newItem: AnnouncementItem = {
      id: `a${String(announcements.length + 1).padStart(3, '0')}`,
      title: form.title.trim(),
      category: form.category,
      priority: form.priority,
      content: form.content.trim(),
      pinned: form.pinned,
      date: '2026-11-29',
      author: psCurrentUser.name,
    };
    setAnnouncements(prev => [newItem, ...prev]);
    toast.success('Announcement published');
    setShowModal(false);
    setForm({ title: '', category: 'General', priority: 'normal', content: '', pinned: false });
  };

  return (
    <PSLayout pageTitle="Announcements">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Announcements</h1>
          <p className="ps-page-subtitle">Company-wide announcements and updates</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={14} /> New Announcement
          </button>
        </div>
      </div>

      {/* Pinned Announcements */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Pin size={14} style={{ color: 'var(--ps-text-muted)' }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Pinned</span>
        </div>
        {announcements.filter(a => a.pinned).map(a => (
          <div key={a.id} className="ps-card ps-mb-4" style={{ borderLeft: '3px solid var(--ps-rose)' }}>
            <div className="ps-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className={`ps-badge ${categoryColors[a.category] || 'ps-badge-slate'}`}>{a.category}</span>
                  <span className={`ps-badge ${priorityBadge(a.priority)}`}>{a.priority} priority</span>
                </div>
                <span style={{ fontSize: 11, color: 'var(--ps-text-subtle)' }}>{a.date}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ps-text)', marginBottom: '0.5rem' }}>{a.title}</div>
              <div style={{ fontSize: 13, color: 'var(--ps-text-secondary)', lineHeight: 1.6 }}>{a.content}</div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)', marginTop: '0.5rem' }}>Posted by {a.author}</div>
            </div>
          </div>
        ))}
      </div>

      {/* All Announcements */}
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>All Announcements</div>
        {announcements.filter(a => !a.pinned).map(a => (
          <div key={a.id} className="ps-card ps-mb-4">
            <div className="ps-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className={`ps-badge ${categoryColors[a.category] || 'ps-badge-slate'}`}>{a.category}</span>
                </div>
                <span style={{ fontSize: 11, color: 'var(--ps-text-subtle)' }}>{a.date}</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ps-text)', marginBottom: '0.5rem' }}>{a.title}</div>
              <div style={{ fontSize: 13, color: 'var(--ps-text-secondary)', lineHeight: 1.6 }}>{a.content}</div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)', marginTop: '0.5rem' }}>Posted by {a.author}</div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">New Announcement</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="ps-form-group">
                  <label className="ps-label">Title *</label>
                  <input className="ps-input" placeholder="Announcement title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
                </div>
                <div className="ps-form-grid">
                  <div className="ps-form-group">
                    <label className="ps-label">Category *</label>
                    <select className="ps-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                      {Object.keys(categoryColors).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="ps-form-group">
                    <label className="ps-label">Priority</label>
                    <select className="ps-select" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                      <option value="normal">normal</option>
                      <option value="high">high</option>
                    </select>
                  </div>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Content *</label>
                  <textarea className="ps-textarea" style={{ minHeight: 100 }} placeholder="Write announcement content…" value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 13, cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.pinned} onChange={e => setForm(f => ({ ...f, pinned: e.target.checked }))} />
                  <span>Pin this announcement</span>
                </label>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handlePublish}>Publish</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

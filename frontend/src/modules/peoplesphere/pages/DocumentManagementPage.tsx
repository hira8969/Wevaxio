import React, { useState } from 'react';
import { Plus, Download, FileText, File, Image } from 'lucide-react';
import { toast } from 'sonner';
import { psDocuments, psCurrentUser } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';
import { downloadText } from '../utils/exportCsv';

type DocItem = typeof psDocuments[number];

export function DocumentManagementPage() {
  const [documents, setDocuments] = useState<DocItem[]>(psDocuments);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [viewing, setViewing] = useState<DocItem | null>(null);
  const [form, setForm] = useState({ name: '', category: 'Policy', type: 'PDF', access: 'All Employees' });

  const categories = ['all', ...Array.from(new Set(documents.map(d => d.category)))];

  const filtered = documents.filter(doc => {
    const matchSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || doc.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const typeIcon = (type: string) => {
    if (type === 'PDF') return <FileText size={16} style={{ color: '#e11d48' }} />;
    if (type === 'PNG' || type === 'JPG') return <Image size={16} style={{ color: '#7c3aed' }} />;
    return <File size={16} style={{ color: '#2563eb' }} />;
  };

  const categoryBadge: Record<string, string> = {
    Policy: 'ps-badge-blue',
    Benefits: 'ps-badge-emerald',
    Finance: 'ps-badge-violet',
    Organization: 'ps-badge-teal',
    Performance: 'ps-badge-amber',
  };

  const handleUpload = () => {
    if (!form.name.trim()) return;
    const newDoc: DocItem = {
      id: `doc${String(documents.length + 1).padStart(3, '0')}`,
      name: form.name.trim(),
      category: form.category,
      uploadedBy: psCurrentUser.name,
      uploadedOn: '2026-11-29',
      size: '1.2 MB',
      type: form.type,
      access: form.access,
    };
    setDocuments(prev => [newDoc, ...prev]);
    toast.success(`Uploaded "${newDoc.name}"`);
    setShowModal(false);
    setForm({ name: '', category: 'Policy', type: 'PDF', access: 'All Employees' });
  };

  const handleDownload = (doc: DocItem) => {
    downloadText(
      `${doc.name.toLowerCase().replace(/\s+/g, '-')}.txt`,
      `WEVAXIO PeopleSphere Document\nTitle: ${doc.name}\nCategory: ${doc.category}\nUploaded By: ${doc.uploadedBy}\nDate: ${doc.uploadedOn}\nAccess: ${doc.access}\n`
    );
    toast.success(`Downloaded ${doc.name}`);
  };

  return (
    <PSLayout pageTitle="Documents">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Document Management</h1>
          <p className="ps-page-subtitle">{documents.length} documents across all categories</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}><Plus size={14} /> Upload Document</button>
        </div>
      </div>

      <div className="ps-filter-bar">
        <input className="ps-input" style={{ maxWidth: 280 }} placeholder="Search documents…"
          value={search} onChange={e => setSearch(e.target.value)} />
        <select className="ps-select" style={{ width: 'auto', minWidth: 160 }}
          value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
        {filtered.map(doc => (
          <div key={doc.id} className="ps-card" style={{ cursor: 'default' }}>
            <div className="ps-card-body">
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ width: 40, height: 40, background: 'var(--ps-bg-alt)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {typeIcon(doc.type)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ps-text)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{doc.size} · {doc.type}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span className={`ps-badge ${categoryBadge[doc.category] || 'ps-badge-slate'}`}>{doc.category}</span>
                <span style={{ fontSize: 11, color: 'var(--ps-text-subtle)' }}>{doc.uploadedOn}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--ps-text-muted)', marginBottom: '0.75rem' }}>
                By {doc.uploadedBy} · {doc.access}
              </div>
              <div style={{ display: 'flex', gap: '0.375rem' }}>
                <button className="ps-btn ps-btn-sm ps-btn-secondary" style={{ flex: 1 }} onClick={() => setViewing(doc)}>View</button>
                <button className="ps-btn ps-btn-sm ps-btn-ghost" title="Download" onClick={() => handleDownload(doc)}><Download size={12} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {viewing && (
        <div className="ps-modal-overlay" onClick={() => setViewing(null)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">{viewing.name}</div>
              <button className="ps-icon-btn" onClick={() => setViewing(null)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Category</span><span>{viewing.category}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Format & Size</span><span>{viewing.type} · {viewing.size}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Uploaded By</span><span>{viewing.uploadedBy}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Access Level</span><span>{viewing.access}</span></div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setViewing(null)}>Close</button>
              <button className="ps-btn ps-btn-primary" onClick={() => handleDownload(viewing)}><Download size={14} /> Download</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Upload Document</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body" style={{ display: 'grid', gap: '1rem' }}>
              <div className="ps-form-group">
                <label className="ps-label">Document Title *</label>
                <input className="ps-input" placeholder="e.g. Travel Policy 2026" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="ps-form-grid">
                <div className="ps-form-group">
                  <label className="ps-label">Category</label>
                  <select className="ps-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {Object.keys(categoryBadge).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">File Type</label>
                  <select className="ps-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                    <option value="PDF">PDF</option>
                    <option value="DOCX">DOCX</option>
                    <option value="PNG">PNG</option>
                  </select>
                </div>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Access Scope</label>
                <select className="ps-select" value={form.access} onChange={e => setForm(f => ({ ...f, access: e.target.value }))}>
                  <option value="All Employees">All Employees</option>
                  <option value="Managers Only">Managers Only</option>
                  <option value="HR & Finance">HR & Finance</option>
                </select>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handleUpload}>Upload</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

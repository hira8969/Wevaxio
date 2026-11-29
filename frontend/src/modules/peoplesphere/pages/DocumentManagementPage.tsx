import React, { useState } from 'react';
import { Plus, Download, FileText, File, Image } from 'lucide-react';
import { psDocuments } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function DocumentManagementPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const categories = ['all', ...Array.from(new Set(psDocuments.map(d => d.category)))];

  const filtered = psDocuments.filter(doc => {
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

  return (
    <PSLayout pageTitle="Documents">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Document Management</h1>
          <p className="ps-page-subtitle">{psDocuments.length} documents across all categories</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary"><Plus size={14} /> Upload Document</button>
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
                <button className="ps-btn ps-btn-sm ps-btn-secondary" style={{ flex: 1 }}>View</button>
                <button className="ps-btn ps-btn-sm ps-btn-ghost"><Download size={12} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PSLayout>
  );
}

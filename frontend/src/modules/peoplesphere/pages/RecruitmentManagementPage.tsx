import React, { useState } from 'react';
import { Plus, Users, Briefcase, TrendingUp } from 'lucide-react';
import { psJobOpenings, psCandidates } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function RecruitmentManagementPage() {
  const [activeTab, setActiveTab] = useState('jobs');
  const [showModal, setShowModal] = useState(false);

  const stageBadge = (stage: string) => {
    const map: Record<string, string> = {
      'Review': 'ps-badge-blue',
      'Screening': 'ps-badge-indigo',
      'Interviewing': 'ps-badge-violet',
      'HR Round': 'ps-badge-teal',
      'Portfolio Review': 'ps-badge-teal',
      'Offer': 'ps-badge-emerald',
      'Offer Sent': 'ps-badge-emerald',
      'Closed': 'ps-badge-slate',
    };
    return map[stage] || 'ps-badge-slate';
  };

  return (
    <PSLayout pageTitle="Recruitment">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Recruitment Management</h1>
          <p className="ps-page-subtitle">Track job openings, candidates and hiring pipeline</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={14} /> Post Job
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Open Positions', value: psJobOpenings.filter(j => j.status === 'active').length, color: 'blue', icon: Briefcase },
          { label: 'Total Applicants', value: psJobOpenings.reduce((s, j) => s + j.applicants, 0), color: 'violet', icon: Users },
          { label: 'In Pipeline', value: psCandidates.filter(c => c.status === 'active').length, color: 'teal', icon: TrendingUp },
          { label: 'Offers Sent', value: psCandidates.filter(c => c.stage.includes('Offer')).length, color: 'emerald', icon: Briefcase },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><s.icon size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="ps-tabs">
        {['jobs', 'candidates', 'pipeline'].map(tab => (
          <button key={tab} className={`ps-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'jobs' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Type</th>
                <th>Location</th>
                <th>Experience</th>
                <th>Applicants</th>
                <th>Stage</th>
                <th>Status</th>
                <th>Posted</th>
              </tr>
            </thead>
            <tbody>
              {psJobOpenings.map(job => (
                <tr key={job.id}>
                  <td style={{ fontWeight: 600 }}>{job.title}</td>
                  <td>{job.department}</td>
                  <td><span className="ps-badge ps-badge-indigo">{job.type}</span></td>
                  <td style={{ color: 'var(--ps-text-muted)', fontSize: 12 }}>{job.location}</td>
                  <td style={{ fontSize: 12 }}>{job.experience}</td>
                  <td><span className="ps-badge ps-badge-blue">{job.applicants}</span></td>
                  <td><span className={`ps-badge ${stageBadge(job.stage)}`}>{job.stage}</span></td>
                  <td><span className={`ps-badge ${job.status === 'active' ? 'ps-badge-emerald' : 'ps-badge-slate'}`}>{job.status}</span></td>
                  <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{job.postedOn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'candidates' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Applied For</th>
                <th>Stage</th>
                <th>Score</th>
                <th>Applied On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {psCandidates.map(c => {
                const job = psJobOpenings.find(j => j.id === c.jobId);
                return (
                  <tr key={c.id}>
                    <td>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>{c.email}</div>
                      </div>
                    </td>
                    <td>{job?.title || '—'}</td>
                    <td><span className={`ps-badge ${stageBadge(c.stage)}`}>{c.stage}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className="ps-progress" style={{ width: 60 }}>
                          <div className="ps-progress-bar" style={{ width: `${c.score}%`, background: c.score >= 85 ? 'var(--ps-emerald)' : c.score >= 70 ? 'var(--ps-blue)' : 'var(--ps-amber)' }}></div>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{c.score}%</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{c.appliedOn}</td>
                    <td>
                      <div className="ps-table-actions">
                        <button className="ps-btn ps-btn-sm ps-btn-primary">Move Stage</button>
                        <button className="ps-btn ps-btn-sm ps-btn-secondary">Profile</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'pipeline' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
          {['Screening', 'Technical Interview', 'HR Round', 'Portfolio Review', 'Offer Sent'].map(stage => {
            const stageCandidates = psCandidates.filter(c => c.stage === stage);
            return (
              <div key={stage} className="ps-card">
                <div className="ps-card-header" style={{ padding: '0.875rem 1rem' }}>
                  <div className="ps-card-title" style={{ fontSize: 12 }}>{stage}</div>
                  <span className="ps-badge ps-badge-blue">{stageCandidates.length}</span>
                </div>
                <div className="ps-card-body" style={{ padding: '0.75rem 1rem', minHeight: 80 }}>
                  {stageCandidates.length === 0 ? (
                    <div style={{ fontSize: 12, color: 'var(--ps-text-subtle)', textAlign: 'center', paddingTop: '1rem' }}>No candidates</div>
                  ) : stageCandidates.map(c => (
                    <div key={c.id} style={{ background: 'var(--ps-bg-alt)', borderRadius: 6, padding: '0.5rem', marginBottom: '0.5rem', fontSize: 12 }}>
                      <div style={{ fontWeight: 600 }}>{c.name}</div>
                      <div style={{ color: 'var(--ps-text-muted)' }}>{c.score}% match</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showModal && (
        <div className="ps-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ps-modal ps-modal-lg" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Post New Job Opening</div>
              <button className="ps-icon-btn" onClick={() => setShowModal(false)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body">
              <div className="ps-form-grid">
                <div className="ps-form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="ps-label">Job Title *</label>
                  <input className="ps-input" placeholder="e.g. Senior Backend Engineer" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Department *</label>
                  <select className="ps-select"><option>Engineering</option><option>Marketing</option><option>Product</option></select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Employment Type</label>
                  <select className="ps-select"><option>Full-time</option><option>Part-time</option><option>Contract</option></select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Location</label>
                  <input className="ps-input" placeholder="Lahore / Remote" />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Experience Required</label>
                  <input className="ps-input" placeholder="e.g. 3+ years" />
                </div>
                <div className="ps-form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="ps-label">Job Description *</label>
                  <textarea className="ps-textarea" style={{ minHeight: 100 }} placeholder="Describe the role, responsibilities and requirements…" />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={() => setShowModal(false)}>Publish Job</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

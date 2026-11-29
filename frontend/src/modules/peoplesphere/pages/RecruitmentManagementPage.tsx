import React, { useState } from 'react';
import { Plus, Users, Briefcase, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { psJobOpenings, psCandidates } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

type JobItem = typeof psJobOpenings[number];
type CandidateItem = typeof psCandidates[number];

const STAGES = ['Screening', 'Technical Interview', 'HR Round', 'Portfolio Review', 'Offer Sent'];

export function RecruitmentManagementPage() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'candidates' | 'pipeline'>('jobs');
  const [jobs, setJobs] = useState<JobItem[]>(psJobOpenings);
  const [candidates, setCandidates] = useState<CandidateItem[]>(psCandidates);
  const [showModal, setShowModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateItem | null>(null);
  const [jobForm, setJobForm] = useState({
    title: '',
    department: 'Engineering',
    type: 'Full-time',
    location: 'Lahore / Remote',
    experience: '3+ years',
  });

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

  const handlePublishJob = () => {
    if (!jobForm.title.trim()) return;
    const newJob: JobItem = {
      id: `j${String(jobs.length + 1).padStart(3, '0')}`,
      title: jobForm.title.trim(),
      department: jobForm.department,
      type: jobForm.type,
      location: jobForm.location.trim() || 'Remote',
      applicants: 0,
      stage: 'Review',
      postedOn: '2026-11-29',
      status: 'active',
      experience: jobForm.experience.trim() || '2+ years',
    };
    setJobs(prev => [newJob, ...prev]);
    toast.success(`Published job: ${newJob.title}`);
    setShowModal(false);
    setJobForm(f => ({ ...f, title: '' }));
  };

  const handleMoveStage = (candidateId: string) => {
    setCandidates(prev =>
      prev.map(c => {
        if (c.id !== candidateId) return c;
        const idx = STAGES.indexOf(c.stage);
        const nextStage = idx >= 0 && idx < STAGES.length - 1 ? STAGES[idx + 1] : 'Offer Sent';
        toast.success(`${c.name} moved to ${nextStage}`);
        return { ...c, stage: nextStage };
      })
    );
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
          { label: 'Open Positions', value: jobs.filter(j => j.status === 'active').length, color: 'blue', icon: Briefcase },
          { label: 'Total Applicants', value: jobs.reduce((s, j) => s + j.applicants, 0), color: 'violet', icon: Users },
          { label: 'In Pipeline', value: candidates.filter(c => c.status === 'active').length, color: 'teal', icon: TrendingUp },
          { label: 'Offers Sent', value: candidates.filter(c => c.stage.includes('Offer')).length, color: 'emerald', icon: Briefcase },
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
        {(['jobs', 'candidates', 'pipeline'] as const).map(tab => (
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
              {jobs.map(job => (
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
              {candidates.map(c => {
                const job = jobs.find(j => j.id === c.jobId);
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
                        <button className="ps-btn ps-btn-sm ps-btn-primary" onClick={() => handleMoveStage(c.id)}>Move Stage</button>
                        <button className="ps-btn ps-btn-sm ps-btn-secondary" onClick={() => setSelectedCandidate(c)}>Profile</button>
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
          {STAGES.map(stage => {
            const stageCandidates = candidates.filter(c => c.stage === stage);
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
                    <div
                      key={c.id}
                      onClick={() => setSelectedCandidate(c)}
                      style={{ background: 'var(--ps-bg-alt)', borderRadius: 6, padding: '0.5rem', marginBottom: '0.5rem', fontSize: 12, cursor: 'pointer' }}
                    >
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

      {selectedCandidate && (
        <div className="ps-modal-overlay" onClick={() => setSelectedCandidate(null)}>
          <div className="ps-modal" onClick={e => e.stopPropagation()}>
            <div className="ps-modal-header">
              <div className="ps-modal-title">Candidate Profile</div>
              <button className="ps-icon-btn" onClick={() => setSelectedCandidate(null)}><span style={{ fontSize: 16 }}>✕</span></button>
            </div>
            <div className="ps-modal-body" style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Name</span><strong>{selectedCandidate.name}</strong></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Email</span><span>{selectedCandidate.email}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Applied For</span><span>{jobs.find(j => j.id === selectedCandidate.jobId)?.title || '—'}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Current Stage</span><span className={`ps-badge ${stageBadge(selectedCandidate.stage)}`}>{selectedCandidate.stage}</span></div>
              <div className="ps-flex ps-justify-between"><span className="ps-text-muted">Match Score</span><strong>{selectedCandidate.score}%</strong></div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setSelectedCandidate(null)}>Close</button>
              <button className="ps-btn ps-btn-primary" onClick={() => { handleMoveStage(selectedCandidate.id); setSelectedCandidate(null); }}>Advance Stage</button>
            </div>
          </div>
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
                  <input className="ps-input" placeholder="e.g. Senior Backend Engineer" value={jobForm.title} onChange={e => setJobForm(f => ({ ...f, title: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Department *</label>
                  <select className="ps-select" value={jobForm.department} onChange={e => setJobForm(f => ({ ...f, department: e.target.value }))}>
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Product">Product</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Employment Type</label>
                  <select className="ps-select" value={jobForm.type} onChange={e => setJobForm(f => ({ ...f, type: e.target.value }))}>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Location</label>
                  <input className="ps-input" placeholder="Lahore / Remote" value={jobForm.location} onChange={e => setJobForm(f => ({ ...f, location: e.target.value }))} />
                </div>
                <div className="ps-form-group">
                  <label className="ps-label">Experience Required</label>
                  <input className="ps-input" placeholder="e.g. 3+ years" value={jobForm.experience} onChange={e => setJobForm(f => ({ ...f, experience: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="ps-modal-footer">
              <button className="ps-btn ps-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ps-btn ps-btn-primary" onClick={handlePublishJob}>Publish Job</button>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

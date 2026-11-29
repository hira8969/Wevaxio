import React, { useState } from 'react';
import { TrendingUp, Award, Star } from 'lucide-react';
import { psPerformanceReviews } from '../data/mockData';
import { PSLayout } from '../layouts/PSLayout';

export function PerformanceManagementPage() {
  const [activeTab, setActiveTab] = useState('reviews');
  const completed = psPerformanceReviews.filter(r => r.status === 'completed');
  const pending = psPerformanceReviews.filter(r => r.status === 'pending');
  const avgScore = Math.round(completed.reduce((s, r) => s + r.overall, 0) / completed.length);

  return (
    <PSLayout pageTitle="Performance">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">Performance Management</h1>
          <p className="ps-page-subtitle">Q3 2026 performance cycle · {psPerformanceReviews.length} employees</p>
        </div>
        <div className="ps-page-actions">
          <button className="ps-btn ps-btn-primary"><TrendingUp size={14} /> Start Review Cycle</button>
        </div>
      </div>

      {/* Stats */}
      <div className="ps-stat-grid ps-mb-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Avg Performance', value: `${avgScore}/100`, color: 'blue', icon: TrendingUp },
          { label: 'Reviews Completed', value: completed.length, color: 'emerald', icon: Award },
          { label: 'Reviews Pending', value: pending.length, color: 'amber', icon: Star },
          { label: 'Top Performer', value: 'Zain Ali', color: 'violet', icon: Award },
        ].map(s => (
          <div key={s.label} className="ps-stat-card">
            <div className={`ps-stat-icon ${s.color}`}><s.icon size={20} /></div>
            <div className="ps-stat-info">
              <div className="ps-stat-label">{s.label}</div>
              <div className="ps-stat-value" style={{ fontSize: typeof s.value === 'string' && s.value.length > 7 ? 16 : 24 }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="ps-tabs">
        {['reviews', 'goals'].map(tab => (
          <button key={tab} className={`ps-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab === 'reviews' ? 'Performance Reviews' : 'Goal Tracking'}
          </button>
        ))}
      </div>

      {activeTab === 'reviews' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {psPerformanceReviews.map(review => (
            <div key={review.id} className="ps-card">
              <div className="ps-card-body">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                    <div className="ps-avatar ps-avatar-lg">{review.name.split(' ').map(n => n[0]).join('')}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>{review.name}</span>
                        <span className={`ps-badge ${review.status === 'completed' ? 'ps-badge-emerald' : 'ps-badge-amber'}`}>{review.status}</span>
                      </div>
                      {review.status === 'completed' ? (
                        <>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginTop: '0.75rem' }}>
                            {[
                              { label: 'Overall', value: review.overall },
                              { label: 'Goals', value: review.goals },
                              { label: 'Skills', value: review.skills },
                            ].map(metric => (
                              <div key={metric.label}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                                  <span style={{ color: 'var(--ps-text-muted)' }}>{metric.label}</span>
                                  <span style={{ fontWeight: 600 }}>{metric.value}%</span>
                                </div>
                                <div className="ps-progress">
                                  <div className="ps-progress-bar" style={{
                                    width: `${metric.value}%`,
                                    background: metric.value >= 90 ? 'var(--ps-emerald)' : metric.value >= 75 ? 'var(--ps-blue)' : 'var(--ps-amber)'
                                  }}></div>
                                </div>
                              </div>
                            ))}
                          </div>
                          {review.feedback && (
                            <div style={{ marginTop: '0.75rem', fontSize: 12, color: 'var(--ps-text-muted)', fontStyle: 'italic', background: 'var(--ps-bg-alt)', padding: '0.5rem 0.75rem', borderRadius: 6 }}>
                              "{review.feedback}"
                            </div>
                          )}
                        </>
                      ) : (
                        <div style={{ fontSize: 12, color: 'var(--ps-text-muted)', marginTop: 4 }}>Review not yet started</div>
                      )}
                    </div>
                  </div>
                  <div>
                    {review.status === 'completed' ? (
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 28, fontWeight: 800, color: review.overall >= 90 ? 'var(--ps-emerald)' : review.overall >= 75 ? 'var(--ps-blue)' : 'var(--ps-amber)' }}>{review.overall}</div>
                        <div style={{ fontSize: 10, color: 'var(--ps-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>score</div>
                      </div>
                    ) : (
                      <button className="ps-btn ps-btn-primary ps-btn-sm">Start Review</button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'goals' && (
        <div className="ps-table-wrap">
          <table className="ps-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Goal</th>
                <th>Progress</th>
                <th>Deadline</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { emp: 'Zain Ali', goal: 'Launch v3 platform by Q4', progress: 85, deadline: '2026-12-31', status: 'on-track' },
                { emp: 'Sara Baig', goal: 'Increase organic traffic by 40%', progress: 72, deadline: '2026-12-31', status: 'on-track' },
                { emp: 'Nida Khan', goal: 'Ship 3 new product features', progress: 90, deadline: '2026-12-15', status: 'ahead' },
                { emp: 'Ali Hussain', goal: 'Complete AWS certification', progress: 60, deadline: '2026-12-31', status: 'on-track' },
                { emp: 'Bilal Tahir', goal: 'Close ₨5M in enterprise deals', progress: 48, deadline: '2026-12-31', status: 'at-risk' },
              ].map(g => (
                <tr key={g.emp}>
                  <td style={{ fontWeight: 600 }}>{g.emp}</td>
                  <td>{g.goal}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="ps-progress" style={{ width: 100 }}>
                        <div className="ps-progress-bar" style={{ width: `${g.progress}%`, background: g.status === 'ahead' ? 'var(--ps-emerald)' : g.status === 'at-risk' ? 'var(--ps-rose)' : 'var(--ps-blue)' }}></div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{g.progress}%</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{g.deadline}</td>
                  <td>
                    <span className={`ps-badge ${g.status === 'ahead' ? 'ps-badge-emerald' : g.status === 'at-risk' ? 'ps-badge-rose' : 'ps-badge-blue'}`}>
                      {g.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PSLayout>
  );
}

import React, { useState } from 'react';
import { Save, Building2, Bell, Shield, Mail, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { PSLayout } from '../layouts/PSLayout';

export function HRMSSettingsPage() {
  const [activeTab, setActiveTab] = useState('company');
  const [saved, setSaved] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState<boolean[]>([
    true, true, true, true, true, false, false, false
  ]);

  const handleSave = () => {
    setSaved(true);
    toast.success('HRMS settings saved');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <PSLayout pageTitle="Settings">
      <div className="ps-page-header">
        <div>
          <h1 className="ps-page-title">HRMS Settings</h1>
          <p className="ps-page-subtitle">Configure your PeopleSphere HRMS preferences</p>
        </div>
        <div className="ps-page-actions">
          <button className={`ps-btn ${saved ? 'ps-btn-secondary' : 'ps-btn-primary'}`} onClick={handleSave}>
            <Save size={14} /> {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="ps-tabs">
        {[
          { id: 'company', label: 'Company', icon: Building2 },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'security', label: 'Security', icon: Shield },
          { id: 'email', label: 'Email', icon: Mail },
          { id: 'localization', label: 'Localization', icon: Globe },
        ].map(tab => (
          <button key={tab.id} className={`ps-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'company' && (
        <div className="ps-card">
          <div className="ps-card-header">
            <div className="ps-card-title">Company Information</div>
          </div>
          <div className="ps-card-body">
            <div className="ps-form-grid">
              <div className="ps-form-group">
                <label className="ps-label">Company Name</label>
                <input className="ps-input" defaultValue="WEVAXIO Technologies" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">HR Email</label>
                <input className="ps-input" defaultValue="hr@wevaxio.com" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Company Phone</label>
                <input className="ps-input" defaultValue="+92-42-00000000" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Industry</label>
                <select className="ps-select" defaultValue="Technology">
                  <option>Technology</option>
                  <option>Finance</option>
                  <option>Healthcare</option>
                  <option>Retail</option>
                </select>
              </div>
              <div className="ps-form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="ps-label">Company Address</label>
                <textarea className="ps-textarea" defaultValue="123 Tech Park, DHA Phase 6, Lahore, Pakistan" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Financial Year Start</label>
                <select className="ps-select"><option>January</option><option>April</option><option>July</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Working Days per Week</label>
                <select className="ps-select"><option>5 days (Mon–Fri)</option><option>6 days (Mon–Sat)</option></select>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="ps-card">
          <div className="ps-card-header"><div className="ps-card-title">Notification Preferences</div></div>
          <div className="ps-card-body">
            {[
              { label: 'Leave Request Submitted', desc: 'Notify HR when an employee submits a leave request' },
              { label: 'Leave Request Approved/Rejected', desc: 'Notify employee of their leave request decision' },
              { label: 'Payroll Processed', desc: 'Send payslip email notification to employees' },
              { label: 'New Job Application', desc: 'Notify recruiter of new job applications' },
              { label: 'Performance Review Due', desc: 'Remind managers of upcoming reviews' },
              { label: 'Expense Claim Submitted', desc: 'Notify finance of pending expense claims' },
              { label: 'Expense Approved/Rejected', desc: 'Notify employee of expense decision' },
              { label: 'Company Announcement', desc: 'Send push notification for new announcements' },
            ].map((item, i) => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: i < 7 ? '1px solid var(--ps-border)' : 'none' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--ps-text-muted)' }}>{item.desc}</div>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24, flexShrink: 0 }}>
                  <input
                    type="checkbox"
                    checked={notifPrefs[i]}
                    onChange={() => setNotifPrefs(prev => prev.map((v, idx) => (idx === i ? !v : v)))}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{ position: 'absolute', cursor: 'pointer', inset: 0, background: notifPrefs[i] ? 'var(--ps-blue)' : 'var(--ps-border)', borderRadius: 24, transition: '0.2s' }}>
                    <span style={{ position: 'absolute', height: 18, width: 18, left: notifPrefs[i] ? 23 : 3, bottom: 3, background: 'white', borderRadius: '50%', transition: '0.2s' }}></span>
                  </span>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="ps-card">
          <div className="ps-card-header"><div className="ps-card-title">Security Settings</div></div>
          <div className="ps-card-body">
            <div className="ps-form-grid">
              <div className="ps-form-group">
                <label className="ps-label">Session Timeout</label>
                <select className="ps-select"><option>30 minutes</option><option>1 hour</option><option>4 hours</option><option>8 hours</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Password Minimum Length</label>
                <input className="ps-input" type="number" defaultValue={8} min={6} max={32} />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Two-Factor Authentication</label>
                <select className="ps-select"><option>Disabled</option><option>Optional</option><option>Required for Admins</option><option>Required for All</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Login Attempts Before Lockout</label>
                <input className="ps-input" type="number" defaultValue={5} min={3} max={10} />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'email' && (
        <div className="ps-card">
          <div className="ps-card-header"><div className="ps-card-title">Email Configuration</div></div>
          <div className="ps-card-body">
            <div className="ps-form-grid">
              <div className="ps-form-group">
                <label className="ps-label">SMTP Host</label>
                <input className="ps-input" placeholder="smtp.gmail.com" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">SMTP Port</label>
                <input className="ps-input" type="number" placeholder="587" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">SMTP Username</label>
                <input className="ps-input" placeholder="noreply@wevaxio.com" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">SMTP Password</label>
                <input className="ps-input" type="password" placeholder="••••••••" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Sender Name</label>
                <input className="ps-input" defaultValue="WEVAXIO HR" />
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Encryption</label>
                <select className="ps-select"><option>TLS</option><option>SSL</option><option>None</option></select>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'localization' && (
        <div className="ps-card">
          <div className="ps-card-header"><div className="ps-card-title">Localization & Regional</div></div>
          <div className="ps-card-body">
            <div className="ps-form-grid">
              <div className="ps-form-group">
                <label className="ps-label">Country</label>
                <select className="ps-select"><option>Pakistan</option><option>UAE</option><option>India</option><option>UK</option><option>USA</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Currency</label>
                <select className="ps-select"><option>PKR (₨)</option><option>USD ($)</option><option>AED (د.إ)</option><option>GBP (£)</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Date Format</label>
                <select className="ps-select"><option>YYYY-MM-DD</option><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Timezone</label>
                <select className="ps-select"><option>Asia/Karachi (PKT+5)</option><option>UTC</option><option>Asia/Dubai</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Week Starts On</label>
                <select className="ps-select"><option>Monday</option><option>Sunday</option></select>
              </div>
              <div className="ps-form-group">
                <label className="ps-label">Language</label>
                <select className="ps-select"><option>English</option><option>Urdu</option><option>Arabic</option></select>
              </div>
            </div>
          </div>
        </div>
      )}
    </PSLayout>
  );
}

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Clock, Calendar, DollarSign,
  Briefcase, TrendingUp, Building2, AlarmClock, Receipt,
  FileText, Megaphone, BarChart3, Shield, Settings,
  ChevronLeft, ChevronRight, Bell, Search,
  Menu, ExternalLink
} from 'lucide-react';
import { psCurrentUser, psEmployees, psLeaveRequests, psAnnouncements } from '../data/mockData';
import '../styles/peoplesphere.css';

const navItems = [
  {
    section: 'Main',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/peoplesphere' },
    ]
  },
  {
    section: 'People',
    items: [
      { id: 'employees', label: 'Employees', icon: Users, path: '/peoplesphere/employees' },
      { id: 'departments', label: 'Departments', icon: Building2, path: '/peoplesphere/departments' },
      { id: 'shifts', label: 'Shift Management', icon: AlarmClock, path: '/peoplesphere/shifts' },
    ]
  },
  {
    section: 'Time & Leave',
    items: [
      { id: 'attendance', label: 'Attendance', icon: Clock, path: '/peoplesphere/attendance' },
      { id: 'leave', label: 'Leave Management', icon: Calendar, path: '/peoplesphere/leave' },
    ]
  },
  {
    section: 'Finance',
    items: [
      { id: 'payroll', label: 'Payroll', icon: DollarSign, path: '/peoplesphere/payroll' },
      { id: 'expenses', label: 'Expenses', icon: Receipt, path: '/peoplesphere/expenses' },
    ]
  },
  {
    section: 'Growth',
    items: [
      { id: 'recruitment', label: 'Recruitment', icon: Briefcase, path: '/peoplesphere/recruitment' },
      { id: 'performance', label: 'Performance', icon: TrendingUp, path: '/peoplesphere/performance' },
    ]
  },
  {
    section: 'Resources',
    items: [
      { id: 'documents', label: 'Documents', icon: FileText, path: '/peoplesphere/documents' },
      { id: 'announcements', label: 'Announcements', icon: Megaphone, path: '/peoplesphere/announcements' },
    ]
  },
  {
    section: 'Admin',
    items: [
      { id: 'reports', label: 'Reports & Analytics', icon: BarChart3, path: '/peoplesphere/reports' },
      { id: 'roles', label: 'Roles & Permissions', icon: Shield, path: '/peoplesphere/roles' },
      { id: 'settings', label: 'Settings', icon: Settings, path: '/peoplesphere/settings' },
    ]
  }
];

const allNavFlat = navItems.flatMap(s => s.items);

interface PSSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function PSSidebar({ collapsed, mobileOpen, onCloseMobile }: PSSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className={`ps-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* Brand */}
      <div className="ps-sidebar-brand" style={{ cursor: 'pointer' }} onClick={() => { navigate('/peoplesphere'); onCloseMobile(); }}>
        <div className="ps-sidebar-brand-icon">PS</div>
        <div className="ps-sidebar-brand-text">
          <div className="ps-sidebar-brand-name">PeopleSphere</div>
          <div className="ps-sidebar-brand-sub">WEVAXIO HRMS</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="ps-sidebar-nav">
        {navItems.map(section => (
          <div key={section.section} className="ps-sidebar-section">
            <div className="ps-sidebar-section-label">{section.section}</div>
            {section.items.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path ||
                (item.path !== '/peoplesphere' && location.pathname.startsWith(item.path));
              return (
                <button
                  key={item.id}
                  className={`ps-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => { navigate(item.path); onCloseMobile(); }}
                  title={collapsed ? item.label : undefined}
                  style={{ width: '100%', textAlign: 'left', border: 'none', background: isActive ? 'rgba(37,99,235,0.2)' : 'transparent' }}
                >
                  <span className="ps-nav-icon">
                    <Icon size={16} />
                  </span>
                  <span className="ps-nav-label">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="ps-sidebar-footer">
        <button
          className="ps-nav-item"
          onClick={() => navigate('/')}
          title={collapsed ? 'Back to WEVAXIO' : undefined}
          style={{ width: '100%', textAlign: 'left', border: 'none', background: 'transparent', marginBottom: '0.5rem' }}
        >
          <span className="ps-nav-icon"><ExternalLink size={15} /></span>
          <span className="ps-nav-label">WEVAXIO Website</span>
        </button>
        <div
          className="ps-sidebar-user"
          title={collapsed ? psCurrentUser.name : undefined}
          style={{ cursor: 'pointer' }}
          onClick={() => { navigate('/peoplesphere/settings'); onCloseMobile(); }}
        >
          <div className="ps-avatar">{psCurrentUser.avatar}</div>
          <div className="ps-sidebar-user-info">
            <div className="ps-sidebar-user-name">{psCurrentUser.name}</div>
            <div className="ps-sidebar-user-role">{psCurrentUser.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

interface PSHeaderProps {
  onMenuToggle: () => void;
  onSidebarCollapse: () => void;
  collapsed: boolean;
  title: string;
}

function PSHeader({ onMenuToggle, onSidebarCollapse, collapsed }: PSHeaderProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showNotif, setShowNotif] = useState(false);
  const [unreadCount, setUnreadCount] = useState(
    psLeaveRequests.filter(l => l.status === 'pending').length + 1
  );

  const q = query.trim().toLowerCase();
  const matchedModules = q ? allNavFlat.filter(m => m.label.toLowerCase().includes(q)).slice(0, 4) : [];
  const matchedEmployees = q ? psEmployees.filter(e =>
    e.name.toLowerCase().includes(q) || e.department.toLowerCase().includes(q)
  ).slice(0, 4) : [];

  return (
    <header className="ps-header">
      <div className="ps-header-left">
        <button className="ps-toggle-btn ps-mobile-menu-btn" onClick={onMenuToggle}
          aria-label="Toggle mobile menu">
          <Menu size={16} />
        </button>
        <button className="ps-toggle-btn ps-desktop-collapse-btn" onClick={onSidebarCollapse} aria-label="Collapse sidebar">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        <div className="ps-search" style={{ position: 'relative' }}>
          <Search size={13} style={{ color: 'var(--ps-text-subtle)', flexShrink: 0 }} />
          <input
            className="ps-search-input"
            placeholder="Search employees, modules…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {q && (matchedModules.length > 0 || matchedEmployees.length > 0) && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0, minWidth: 280,
              background: 'var(--ps-surface)', border: '1px solid var(--ps-border)',
              borderRadius: 10, boxShadow: 'var(--ps-shadow-lg)', zIndex: 300, padding: '0.375rem'
            }}>
              {matchedModules.map(m => (
                <button
                  key={m.id}
                  onClick={() => { navigate(m.path); setQuery(''); }}
                  style={{
                    width: '100%', textAlign: 'left', padding: '0.45rem 0.625rem',
                    border: 'none', background: 'transparent', borderRadius: 6, cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ps-text)'
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{m.label}</span>
                  <span style={{ color: 'var(--ps-text-subtle)' }}>Module</span>
                </button>
              ))}
              {matchedEmployees.map(emp => (
                <button
                  key={emp.id}
                  onClick={() => { navigate(`/peoplesphere/employees/${emp.id}`); setQuery(''); }}
                  style={{
                    width: '100%', textAlign: 'left', padding: '0.45rem 0.625rem',
                    border: 'none', background: 'transparent', borderRadius: 6, cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ps-text)'
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{emp.name}</span>
                  <span style={{ color: 'var(--ps-text-subtle)' }}>{emp.department}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="ps-header-right" style={{ position: 'relative' }}>
        <button className="ps-icon-btn" aria-label="Notifications" onClick={() => setShowNotif(s => !s)}>
          <Bell size={16} />
          {unreadCount > 0 && <span className="ps-badge-dot"></span>}
        </button>
        {showNotif && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: 300,
            background: 'var(--ps-surface)', border: '1px solid var(--ps-border)',
            borderRadius: 12, boxShadow: 'var(--ps-shadow-xl)', zIndex: 300, overflow: 'hidden'
          }}>
            <div style={{
              padding: '0.75rem 1rem', borderBottom: '1px solid var(--ps-border)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ fontWeight: 700, fontSize: 13 }}>Notifications</span>
              <button
                className="ps-btn ps-btn-ghost ps-btn-sm"
                onClick={() => setUnreadCount(0)}
              >
                Mark all read
              </button>
            </div>
            <div style={{ maxHeight: 260, overflowY: 'auto' }}>
              {psLeaveRequests.filter(l => l.status === 'pending').map(l => (
                <button
                  key={l.id}
                  onClick={() => { setShowNotif(false); navigate('/peoplesphere/leave'); }}
                  style={{
                    width: '100%', textAlign: 'left', padding: '0.7rem 1rem',
                    border: 'none', borderBottom: '1px solid var(--ps-border)',
                    background: 'transparent', cursor: 'pointer'
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ps-text)' }}>
                    Leave request from {l.employeeName}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>
                    {l.type} · {l.days} day(s)
                  </div>
                </button>
              ))}
              {psAnnouncements.slice(0, 1).map(a => (
                <button
                  key={a.id}
                  onClick={() => { setShowNotif(false); navigate('/peoplesphere/announcements'); }}
                  style={{
                    width: '100%', textAlign: 'left', padding: '0.7rem 1rem',
                    border: 'none', background: 'transparent', cursor: 'pointer'
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ps-text)' }}>{a.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--ps-text-muted)' }}>Announcement · {a.date}</div>
                </button>
              ))}
            </div>
          </div>
        )}
        <button
          className="ps-avatar"
          title="HRMS Settings"
          onClick={() => navigate('/peoplesphere/settings')}
          style={{ width: 32, height: 32, fontSize: 12, border: 'none', cursor: 'pointer' }}
        >
          {psCurrentUser.avatar}
        </button>
      </div>
    </header>
  );
}

interface PSLayoutProps {
  children: React.ReactNode;
  pageTitle: string;
}

export function PSLayout({ children, pageTitle }: PSLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="wevaxio-peoplesphere">
      <div className="ps-shell">
        <PSSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(c => !c)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.5)',
              zIndex: 199, display: 'block'
            }}
          />
        )}
        <div className="ps-main">
          <PSHeader
            onMenuToggle={() => setMobileOpen(o => !o)}
            onSidebarCollapse={() => setCollapsed(c => !c)}
            collapsed={collapsed}
            title={pageTitle}
          />
          <main className="ps-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Clock, Calendar, DollarSign,
  Briefcase, TrendingUp, Building2, AlarmClock, Receipt,
  FileText, Megaphone, BarChart3, Shield, Settings,
  ChevronLeft, ChevronRight, LogOut, Bell, Search,
  Menu, X
} from 'lucide-react';
import { psCurrentUser } from '../data/mockData';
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

interface PSSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
}

function PSSidebar({ collapsed, onToggle, mobileOpen }: PSSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className={`ps-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* Brand */}
      <div className="ps-sidebar-brand">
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
                  onClick={() => navigate(item.path)}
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
        <div className="ps-sidebar-user" title={collapsed ? psCurrentUser.name : undefined}>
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

function PSHeader({ onMenuToggle, onSidebarCollapse, collapsed, title }: PSHeaderProps) {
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
        <div className="ps-search">
          <Search size={13} style={{ color: 'var(--ps-text-subtle)', flexShrink: 0 }} />
          <input className="ps-search-input" placeholder="Search employees, modules…" />
        </div>
      </div>
      <div className="ps-header-right">
        <button className="ps-icon-btn" aria-label="Notifications">
          <Bell size={16} />
          <span className="ps-badge-dot"></span>
        </button>
        <div className="ps-avatar" style={{ width: 32, height: 32, fontSize: 12 }}>
          {psCurrentUser.avatar}
        </div>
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

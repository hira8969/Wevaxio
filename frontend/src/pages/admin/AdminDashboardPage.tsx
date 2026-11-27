import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  BarChart3,
  Boxes,
  Cpu,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe,
  Inbox,
  LogOut,
  Menu,
  MonitorPlay,
  Search,
  Settings,
  ShoppingCart,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { WevaxioLogo } from '@/components/common/WevaxioLogo';
import { useAuth } from '@/context/AuthContext';
import { BlogModule } from './modules/BlogModule';
import { CustomersModule } from './modules/CustomersModule';
import { DemosModule } from './modules/DemosModule';
import { EnquiriesModule } from './modules/EnquiriesModule';
import { OrdersModule } from './modules/OrdersModule';
import { OverviewModule } from './modules/OverviewModule';
import { PortfolioModule } from './modules/PortfolioModule';
import { PricingModule } from './modules/PricingModule';
import { ProductsModule } from './modules/ProductsModule';
import { SeoModule } from './modules/SeoModule';
import { ServicesModule } from './modules/ServicesModule';
import { SettingsModule } from './modules/SettingsModule';
import { WebsiteModule } from './modules/WebsiteModule';

const NAV_ITEMS = [
  { id: 'overview', label: 'Leads & Sales Analytics', icon: BarChart3, perm: 'overview:read' },
  { id: 'products', label: 'Product Management', icon: Boxes, perm: 'products:write' },
  { id: 'pricing', label: 'Product Pricing', icon: Tag, perm: 'pricing:write' },
  { id: 'demos', label: 'Demo Requests', icon: MonitorPlay, perm: 'demos:read' },
  { id: 'orders', label: 'Orders & Subscriptions', icon: ShoppingCart, perm: 'orders:read' },
  { id: 'customers', label: 'Customer Management', icon: Users, perm: 'customers:read' },
  { id: 'enquiries', label: 'Customer Enquiries', icon: Inbox, perm: 'enquiries:read' },
  { id: 'website', label: 'Website CMS', icon: Globe, perm: 'website:write' },
  { id: 'blog', label: 'Blog Management', icon: FileText, perm: 'blog:write' },
  { id: 'services', label: 'Services CMS', icon: Cpu, perm: 'services:write' },
  { id: 'portfolio', label: 'Portfolio CMS', icon: FolderKanban, perm: 'projects:write' },
  { id: 'seo', label: 'SEO & Sitemap', icon: Search, perm: 'seo:write' },
  { id: 'settings', label: 'Admin Settings', icon: Settings, perm: 'overview:read' },
];

export function AdminDashboardPage() {
  const { user, loading, logout, hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-wvx-canvas flex items-center justify-center text-sm text-wvx-secondary">
        Verifying administrator session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const availableNav = NAV_ITEMS.filter((item) => hasPermission(item.perm));

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return <ProductsModule />;
      case 'pricing':
        return <PricingModule />;
      case 'demos':
        return <DemosModule />;
      case 'orders':
        return <OrdersModule />;
      case 'customers':
        return <CustomersModule />;
      case 'enquiries':
        return <EnquiriesModule />;
      case 'website':
        return <WebsiteModule />;
      case 'services':
        return <ServicesModule />;
      case 'portfolio':
        return <PortfolioModule />;
      case 'blog':
        return <BlogModule />;
      case 'seo':
        return <SeoModule />;
      case 'settings':
        return <SettingsModule />;
      case 'overview':
      default:
        return <OverviewModule onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <>
      <SeoHead title="Admin CMS | WEVAXIO" noIndex />
      <div className="min-h-screen bg-wvx-canvas text-wvx-text flex transition-colors duration-200">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-wvx-border bg-wvx-surface flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 overflow-y-auto ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-5 space-y-6">
            <div className="flex items-center justify-between">
              <WevaxioLogo size="sm" animated={false} />
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
                className="wvx-btn-text lg:hidden rounded-lg p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="space-y-1" aria-label="Admin modules">
              {availableNav.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-wvx-canvas text-wvx-text border border-wvx-accent/40'
                        : 'text-wvx-secondary hover:text-wvx-text hover:bg-wvx-canvas border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-wvx-accent' : ''}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-5 border-t border-wvx-border space-y-3">
            <div className="rounded-xl bg-wvx-canvas border border-wvx-border p-3">
              <div className="text-xs font-medium text-wvx-text truncate">{user.name}</div>
              <div className="font-mono text-[11px] text-wvx-accent mt-0.5">{user.role}</div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="wvx-btn-secondary w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </aside>

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 border-b border-wvx-border bg-wvx-canvas/85 backdrop-blur-xl px-5 lg:px-8 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open sidebar"
                onClick={() => setSidebarOpen(true)}
                className="wvx-btn-text lg:hidden rounded-lg p-2"
              >
                <Menu className="w-4 h-4" />
              </button>
              <h1 className="font-display text-lg md:text-xl font-semibold text-wvx-text">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Leads & Sales Analytics'}
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                to="/"
                target="_blank"
                className="wvx-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs"
              >
                View Live Site <ExternalLink className="w-3.5 h-3.5 text-wvx-accent" />
              </Link>
            </div>
          </header>

          <main className="flex-1 p-5 lg:p-8 max-w-7xl w-full mx-auto">{renderContent()}</main>
        </div>
      </div>
    </>
  );
}

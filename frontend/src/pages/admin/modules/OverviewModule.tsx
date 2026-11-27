import React, { useEffect, useState } from 'react';
import { Boxes, Inbox, MonitorPlay, ShoppingCart, Users } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { api } from '@/lib/api';
import type { LeadsAnalyticsData, OverviewData } from '@/types/cms';

export function OverviewModule({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const [data, setData] = useState<OverviewData | null>(null);
  const [analytics, setAnalytics] = useState<LeadsAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.get<{ data: OverviewData }>('/admin/overview'),
      api.get<{ data: LeadsAnalyticsData }>('/admin/analytics'),
    ])
      .then(([ovRes, anRes]) => {
        if (ovRes.status === 'fulfilled') setData(ovRes.value.data.data);
        if (anRes.status === 'fulfilled') setAnalytics(anRes.value.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return <div className="h-64 rounded-2xl surface-panel animate-pulse" />;
  }

  const cards = [
    {
      label: 'Software Products',
      value: data.metrics.publishedProducts,
      sub: `${data.metrics.publishedPlans} pricing tiers published`,
      icon: Boxes,
      tab: 'products',
    },
    {
      label: 'Demo Requests',
      value: data.metrics.totalDemos,
      sub: `${data.metrics.pendingDemos} pending walkthroughs`,
      icon: MonitorPlay,
      tab: 'demos',
    },
    {
      label: 'Orders & Subscriptions',
      value: data.metrics.totalOrders,
      sub: `${data.metrics.activeSubscriptions} active subscriptions`,
      icon: ShoppingCart,
      tab: 'orders',
    },
    {
      label: 'Customers & Leads',
      value: data.metrics.totalCustomers,
      sub: `${data.metrics.newEnquiries} new enquiries`,
      icon: Users,
      tab: 'customers',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => onNavigate(c.tab)}
              className="text-left surface-panel rounded-2xl p-5 hover:border-wvx-accent/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-wvx-secondary">
                  {c.label}
                </span>
                <Icon className="w-4 h-4 text-wvx-accent" />
              </div>
              <div className="mt-3 font-display text-3xl font-bold text-wvx-text tabular-nums">
                {c.value}
              </div>
              <div className="mt-1 text-xs text-wvx-secondary/75">{c.sub}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 surface-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-wvx-text">
              Leads & Sales Analytics
            </h2>
            <span className="font-mono text-xs text-wvx-accent tabular-nums">
              {analytics ? `$${analytics.totals.pipelineValue.toLocaleString()} Pipeline` : ''}
            </span>
          </div>
          {data.enquiryBreakdown.length === 0 && (!analytics || analytics.ordersByStatus.length === 0) ? (
            <div className="h-52 flex items-center justify-center text-sm text-wvx-secondary/75">
              Leads and order analytics will appear here as submissions arrive.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={
                    analytics && analytics.ordersByStatus.length > 0
                      ? analytics.ordersByStatus
                      : data.enquiryBreakdown
                  }
                >
                  <XAxis dataKey="status" stroke="var(--wvx-text-muted)" fontSize={12} />
                  <YAxis allowDecimals={false} stroke="var(--wvx-text-muted)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--wvx-surface)',
                      border: '1px solid var(--wvx-border)',
                      borderRadius: '10px',
                      color: 'var(--wvx-text)',
                    }}
                  />
                  <Bar dataKey="count" fill="var(--wvx-accent)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 surface-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-wvx-text">
              Recent Demo Requests & Enquiries
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('demos')}
              className="text-xs font-medium text-wvx-accent hover:underline"
            >
              Manage Pipeline
            </button>
          </div>
          {data.recentDemos.length === 0 && data.recentEnquiries.length === 0 ? (
            <div className="py-12 text-center text-sm text-wvx-secondary/75">
              Incoming demo bookings and customer enquiries will appear here.
            </div>
          ) : (
            <div className="divide-y divide-wvx-border">
              {data.recentDemos.slice(0, 3).map((d) => (
                <div key={d._id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-wvx-text truncate">
                      [Demo] {d.fullName} · {d.company}
                    </div>
                    <div className="text-xs text-wvx-secondary/75 truncate">
                      {d.productInterest} ({d.deploymentPreference})
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-wvx-border bg-wvx-canvas px-2.5 py-1 font-mono text-[11px] text-wvx-accent">
                    {d.status}
                  </span>
                </div>
              ))}
              {data.recentEnquiries.slice(0, 3).map((enq) => (
                <div key={enq._id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-wvx-text truncate">
                      [Enquiry] {enq.name}{' '}
                      <span className="text-xs font-normal text-wvx-secondary">({enq.email})</span>
                    </div>
                    <div className="text-xs text-wvx-secondary/75 truncate">
                      {enq.serviceInterest} · {enq.message}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-wvx-border bg-wvx-canvas px-2.5 py-1 font-mono text-[11px] text-wvx-accent">
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="surface-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm text-wvx-secondary">
          <Inbox className="w-4 h-4 text-wvx-accent" />
          <span>
            {data.metrics.totalEnquiries} customer enquiries · {data.metrics.publishedBlogs} blog
            articles · {data.metrics.newsletterSubscribers} newsletter subscribers.
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('orders')}
          className="text-xs font-medium text-wvx-accent hover:underline"
        >
          Manage Orders & Subscriptions
        </button>
      </div>
    </div>
  );
}

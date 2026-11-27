import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Search, Smartphone } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { api } from '@/lib/api';
import type { ServiceItem } from '@/types/cms';

export function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .get<{ data: ServiceItem[] }>('/services')
      .then((res) => setServices(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set(services.map((s) => s.category));
    return ['All', ...Array.from(set)];
  }, [services]);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchCat = category === 'All' || s.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.techStack.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [services, category, search]);

  return (
    <>
      <SeoHead pageKey="services" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Capabilities & Engineering
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Our Services
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-wvx-secondary leading-relaxed">
            Focused disciplines engineered to build intelligent software, spatial websites, mobile
            ecosystems, and scalable cloud infrastructure.
          </p>

          <div className="pt-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors ${
                    category === cat
                      ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                      : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-wvx-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter services or stack..."
                className="w-full rounded-xl border border-wvx-border bg-wvx-surface pl-10 pr-4 py-2 text-sm text-wvx-text placeholder:text-wvx-muted focus:border-wvx-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-72 rounded-2xl surface-panel animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="surface-panel rounded-2xl p-12 text-center text-wvx-muted">
              No services matched your filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((srv, idx) => (
                <Link
                  key={srv._id}
                  to={`/services/${srv.slug}`}
                  className="group surface-panel rounded-2xl p-7 flex flex-col justify-between space-y-6 hover:border-wvx-accent transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-wvx-accent">0{idx + 1}</span>
                      <span className="text-wvx-muted">{srv.category}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-wvx-text group-hover:text-wvx-accent transition-colors">
                      {srv.title}
                    </h2>
                    <p className="text-sm text-wvx-muted leading-relaxed">{srv.shortDescription}</p>
                  </div>

                  <div className="pt-5 border-t border-wvx-border flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {srv.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded bg-wvx-surface border border-wvx-border px-2 py-0.5 font-mono text-[11px] text-wvx-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-wvx-accent shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="surface-panel rounded-2xl p-7 flex flex-col justify-between gap-5 border border-wvx-border">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wvx-elevated border border-wvx-accent text-wvx-accent">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
                    Website Prototype Sandbox
                  </div>
                  <h3 className="font-display text-xl font-semibold text-wvx-text">
                    Explore the Hii-Hair Multi-Portal Website Prototype
                  </h3>
                  <p className="text-sm text-wvx-muted">
                    Preview the luxury landing page, lookbook gallery, booking slot picker, AI style
                    portal, and staff/admin consoles across desktop and tablet screens.
                  </p>
                </div>
              </div>
              <Link
                to="/prototypes?tab=website"
                className="self-start inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110 transition-all"
              >
                Open Website Prototype <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="surface-panel rounded-2xl p-7 flex flex-col justify-between gap-5 border border-wvx-border">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wvx-elevated border border-wvx-accent text-wvx-accent">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
                    Application Prototype Sandbox
                  </div>
                  <h3 className="font-display text-xl font-semibold text-wvx-text">
                    Try the RideNova &amp; FriendlySalary Mobile App Prototypes
                  </h3>
                  <p className="text-sm text-wvx-muted">
                    Click through multi-screen mobility Rider/Driver flows and 17-screen FinTech
                    onboarding, OTP/2FA login, KYC, and repayment prototypes directly in your browser.
                  </p>
                </div>
              </div>
              <Link
                to="/prototypes?tab=mobile"
                className="self-start inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110 transition-all"
              >
                Open Mobile App Prototypes <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


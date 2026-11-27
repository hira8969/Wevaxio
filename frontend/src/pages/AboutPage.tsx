import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Boxes, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { useSite } from '@/context/SiteContext';

export function AboutPage() {
  const { settings } = useSite();

  return (
    <>
      <SeoHead pageKey="about" />
      <section className="pt-36 pb-20 border-b border-wvx-border hairline-grid">
        <div className="container-wvx max-w-5xl space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            About WEVAXIO · Est. 2016
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text leading-[1.02]">
            Building Software Products and Solutions for Modern Organizations.
          </h1>
          <p className="text-lg text-wvx-secondary leading-relaxed max-w-3xl">
            WEVAXIO is a software products, SaaS, and technology solutions company building CRM,
            ERP, education, commerce, inventory, billing, HR, AI-powered software, and bespoke
            enterprise platforms—paired with commercial licensing and implementation support.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="surface-panel rounded-2xl p-8 space-y-4">
            <Compass className="w-6 h-6 text-wvx-accent" />
            <h2 className="font-display text-2xl font-semibold text-wvx-text">
              {settings.visionTitle}
            </h2>
            <p className="text-wvx-secondary leading-relaxed">{settings.visionText}</p>
          </div>
          <div className="surface-panel rounded-2xl p-8 space-y-4">
            <Sparkles className="w-6 h-6 text-wvx-lavender" />
            <h2 className="font-display text-2xl font-semibold text-wvx-text">
              {settings.missionTitle}
            </h2>
            <p className="text-wvx-secondary leading-relaxed">{settings.missionText}</p>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-wvx-border bg-wvx-canvas-alt">
        <div className="container-wvx space-y-10">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-wvx-text">
            How We Serve Customers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Boxes,
                title: 'Product-First Engineering',
                body: 'Our software modules share clean TypeScript contracts, RBAC permissions, and dependable MongoDB persistence.',
              },
              {
                icon: ShieldCheck,
                title: 'Honest Release Transparency',
                body: 'Every software product clearly states whether it is in active development, beta preview, or ready for production rollout.',
              },
              {
                icon: ArrowUpRight,
                title: 'Flexible Commercial Delivery',
                body: 'Choose SaaS subscriptions, dedicated private-cloud licenses, or custom software builds backed by ongoing SLA support.',
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="surface-panel rounded-2xl p-7 space-y-3">
                  <Icon className="w-5 h-5 text-wvx-accent" />
                  <h3 className="font-display text-xl font-semibold text-wvx-text">{p.title}</h3>
                  <p className="text-sm text-wvx-muted leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-future px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
            >
              Explore Software Products <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 rounded-xl border border-wvx-border-strong px-6 py-3.5 text-sm font-medium text-wvx-text"
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

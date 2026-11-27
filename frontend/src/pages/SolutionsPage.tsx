import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Boxes,
  Cloud,
  Code2,
  KeyRound,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';

const SOLUTION_MODELS = [
  {
    icon: Boxes,
    code: '01',
    title: 'Ready-Made Software Products',
    desc: 'Modular software suites across CRM, ERP, School Management, E-Commerce, Inventory, Billing, HR, and AI—engineered for rapid organizational adoption.',
    cta: { label: 'Browse Products', to: '/products' },
  },
  {
    icon: Cloud,
    code: '02',
    title: 'Cloud SaaS Subscriptions',
    desc: 'Managed cloud workspaces with automated backups, multi-role access control, continuous updates, and predictable monthly or annual plans.',
    cta: { label: 'View SaaS Plans', to: '/pricing' },
  },
  {
    icon: Code2,
    code: '03',
    title: 'Custom Software Development',
    desc: 'Bespoke MERN + TypeScript platforms engineered exclusively around your proprietary workflows, integrations, and operational scale.',
    cta: { label: 'Discuss Custom Build', to: '/contact' },
  },
  {
    icon: ShieldCheck,
    code: '04',
    title: 'Enterprise Software Solutions',
    desc: 'Multi-branch governance, isolated data topologies, custom SLA tiers, and seamless API connectivity with existing enterprise tooling.',
    cta: { label: 'Request Enterprise Demo', to: '/request-demo' },
  },
  {
    icon: KeyRound,
    code: '05',
    title: 'Software Licensing',
    desc: 'Flexible on-premise, private VPC, and single-tenant commercial software licensing options giving enterprises full infrastructure control.',
    cta: { label: 'Explore Licensing', to: '/pricing' },
  },
  {
    icon: LifeBuoy,
    code: '06',
    title: 'Implementation & Support',
    desc: 'End-to-end onboarding, data migration, team training, observability setup, and dedicated engineering support across every deployment.',
    cta: { label: 'Speak With Support Desk', to: '/contact' },
  },
];

export function SolutionsPage() {
  return (
    <>
      <SeoHead pageKey="solutions" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx max-w-4xl space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Business Model & Delivery Architecture
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Our Software & Technology Solutions
          </h1>
          <p className="text-base md:text-lg text-wvx-secondary leading-relaxed">
            WEVAXIO builds, develops, sells, and supports software across six flexible commercial
            and technical delivery models tailored to startups, growing businesses, and enterprises.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTION_MODELS.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.code}
                className="surface-panel rounded-2xl p-7 flex flex-col justify-between space-y-6 hover:border-wvx-accent transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-wvx-accent" />
                    <span className="font-mono text-xs text-wvx-accent">{sol.code}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-wvx-text">
                    {sol.title}
                  </h2>
                  <p className="text-sm text-wvx-muted leading-relaxed">{sol.desc}</p>
                </div>

                <Link
                  to={sol.cta.to}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-wvx-accent hover:underline pt-4 border-t border-wvx-border"
                >
                  {sol.cta.label} <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}


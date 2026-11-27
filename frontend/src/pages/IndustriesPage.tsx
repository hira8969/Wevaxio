import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Cpu, Factory, GraduationCap, HeartPulse, ShoppingBag, Truck, Wallet } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';

const INDUSTRIES = [
  {
    icon: ShoppingBag,
    name: 'Retail & E-Commerce',
    summary:
      'High-speed headless storefronts, multi-warehouse inventory tracking, SKU billing, and customer retention CRM.',
    recommended: ['E-Commerce Software', 'Inventory Management Software', 'Billing & Accounting Software'],
  },
  {
    icon: GraduationCap,
    name: 'Education & Institutions',
    summary:
      'Complete campus administration uniting student admissions, digital fee ledgers, attendance, and faculty portals.',
    recommended: ['School Management Software', 'HR Management Software'],
  },
  {
    icon: Factory,
    name: 'Manufacturing & Distribution',
    summary:
      'Procurement approvals, multi-location stock transfers, vendor ledgers, and operational ERP workflows.',
    recommended: ['ERP Software', 'Inventory Management Software'],
  },
  {
    icon: Cpu,
    name: 'Startups & SaaS Companies',
    summary:
      'Rapid product engineering, custom MERN MVPs, AI knowledge copilots, and multi-tenant subscription architecture.',
    recommended: ['AI-Powered Software', 'Custom Business Software', 'CRM Software'],
  },
  {
    icon: Wallet,
    name: 'Financial & Professional Services',
    summary:
      'Automated client invoicing, tax-ready ledgers, deal pipelines, and AI document intelligence with strict RBAC.',
    recommended: ['Billing & Accounting Software', 'CRM Software', 'AI-Powered Software'],
  },
  {
    icon: HeartPulse,
    name: 'Healthcare & Clinics',
    summary:
      'Custom appointment portals, patient record workflows, staff scheduling, and billing automation.',
    recommended: ['Custom Business Software', 'HR Management Software', 'Billing & Accounting Software'],
  },
  {
    icon: Truck,
    name: 'Logistics & Supply Chain',
    summary:
      'Real-time dispatch portals, stock movement ledgers, vendor coordination, and mobile field companion apps.',
    recommended: ['Inventory Management Software', 'ERP Software'],
  },
  {
    icon: Building2,
    name: 'Real Estate & Enterprise Operations',
    summary:
      'Lead-to-closing CRM, project milestone tracking, vendor billing, and custom executive command dashboards.',
    recommended: ['CRM Software', 'ERP Software', 'Custom Business Software'],
  },
];

export function IndustriesPage() {
  return (
    <>
      <SeoHead pageKey="industries" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx max-w-4xl space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Sector Coverage
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Industries We Serve
          </h1>
          <p className="text-base md:text-lg text-wvx-secondary leading-relaxed">
            WEVAXIO delivers software products, SaaS modules, and custom enterprise platforms
            adapted to the regulatory and operational realities of each sector.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                className="surface-panel rounded-2xl p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <Icon className="w-5 h-5 text-wvx-accent" />
                  <h2 className="font-display text-2xl font-semibold text-wvx-text">{ind.name}</h2>
                  <p className="text-sm text-wvx-muted leading-relaxed">{ind.summary}</p>
                </div>

                <div className="pt-4 border-t border-wvx-border space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-wvx-muted">
                    Relevant Solutions
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ind.recommended.map((item) => (
                      <Link
                        key={item}
                        to="/products"
                        className="rounded-lg border border-wvx-border bg-wvx-surface px-2.5 py-1 font-mono text-xs text-wvx-secondary hover:border-wvx-accent hover:text-wvx-accent transition-colors"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="container-wvx mt-12">
          <div className="surface-panel rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-wvx-text">
                Looking for an industry-tailored deployment?
              </h2>
              <p className="text-sm text-wvx-muted mt-1">
                Book a live technical demo to see how our software adapts to your workflows.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110"
            >
              Request a Demo <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


import React from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { useSite } from '@/context/SiteContext';

export function TermsPage() {
  const { settings } = useSite();

  return (
    <>
      <SeoHead pageKey="terms" />
      <section className="pt-36 pb-24">
        <div className="container-wvx max-w-3xl space-y-6">
          <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
            Legal · Updated November 2026
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-wvx-text">
            Terms & Conditions
          </h1>
          <div className="space-y-6 text-base text-wvx-secondary leading-relaxed">
            <p>
              By accessing the WEVAXIO platform or engaging our software products, SaaS
              subscriptions, licenses, or technology services, you agree to these Terms &
              Conditions.
            </p>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                1. Software Products, Subscriptions & Licensing
              </h2>
              <p className="text-wvx-muted">
                WEVAXIO provides ready-made software products, SaaS subscriptions, on-premise
                licensing, custom software development, and implementation support. Software modules
                marked as &quot;In Development&quot; or &quot;Private Beta&quot; represent active roadmap products
                available for preview or early-access reservation prior to general availability.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                2. Sample Case Studies & Intellectual Property
              </h2>
              <p className="text-wvx-muted">
                Case studies labelled &quot;Sample Concept&quot; illustrate WEVAXIO software
                architecture. Commercial intellectual property for custom builds and enterprise
                licenses is governed by the executed Statement of Work or License Agreement.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-wvx-text mb-2">
                3. Governing Law
              </h2>
              <p className="text-wvx-muted">
                These terms are governed by the laws of India, with exclusive jurisdiction in the
                courts of Bhubaneswar, Odisha. Questions may be directed to{' '}
                <a href={`mailto:${settings.email}`} className="text-wvx-accent underline">
                  {settings.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

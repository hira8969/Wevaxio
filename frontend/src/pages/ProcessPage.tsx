import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';

const PHASES = [
  {
    code: '01',
    name: 'Discovery & Architecture',
    duration: 'Week 1–2',
    summary:
      'Align on domain rules, user journeys, database modeling, and security boundaries before writing UI code.',
    outputs: ['Product Architecture Spec', 'MongoDB Schema Design', 'API & RBAC Matrix'],
  },
  {
    code: '02',
    name: 'Design Tokens & Spatial Prototype',
    duration: 'Week 2–4',
    summary:
      'Define editorial typography, responsive layouts, 8-state interactive components, and 3D/motion direction.',
    outputs: ['Figma Design System', 'Interactive Motion Prototype', 'Accessibility Review'],
  },
  {
    code: '03',
    name: 'MERN Platform Engineering',
    duration: 'Week 4–8',
    summary:
      'Build decoupled Express REST APIs, Zod validators, Mongoose ODM models, and React + TypeScript interfaces.',
    outputs: ['Express & MongoDB Backend', 'Frontend & Admin CMS', 'Automated Integration Tests'],
  },
  {
    code: '04',
    name: 'Hardening & Performance QA',
    duration: 'Week 8–9',
    summary:
      'Execute security audits, rate-limiting checks, mobile responsiveness testing, and Core Web Vitals tuning.',
    outputs: ['Security & Validation Audit', 'Cross-Viewport QA', 'SEO & Metadata Verification'],
  },
  {
    code: '05',
    name: 'Launch & Continuous Evolution',
    duration: 'Ongoing',
    summary:
      'Containerized production deployment, team onboarding on the CMS, observability monitoring, and feature sprints.',
    outputs: ['Production Release', 'Admin Training Runbook', 'Telemetry & Support'],
  },
];

export function ProcessPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PHASES[activeIdx];

  return (
    <>
      <SeoHead pageKey="process" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx max-w-4xl space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Methodology
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Our Engineering & Design Process
          </h1>
          <p className="text-lg text-wvx-secondary leading-relaxed">
            Predictable, transparent delivery built on architecture-first planning, continuous
            prototype validation, and automated testing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {PHASES.map((phase, idx) => (
              <button
                key={phase.code}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left rounded-2xl p-5 border transition-all flex items-center justify-between gap-4 ${
                  idx === activeIdx
                    ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                    : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
                }`}
              >
                <div>
                  <div className="font-mono text-xs text-wvx-accent">
                    Phase {phase.code} · {phase.duration}
                  </div>
                  <div className="font-display text-lg font-semibold mt-1">{phase.name}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 surface-panel rounded-2xl p-8 md:p-10 space-y-6">
            <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
              Phase {current.code} · {current.duration}
            </div>
            <h2 className="font-display text-3xl font-semibold text-wvx-text">{current.name}</h2>
            <p className="text-base text-wvx-secondary leading-relaxed">{current.summary}</p>
            <div className="pt-4 border-t border-wvx-border space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted">
                Key Deliverables
              </div>
              {current.outputs.map((out) => (
                <div key={out} className="flex items-center gap-2.5 text-sm text-wvx-text">
                  <CheckCircle2 className="w-4 h-4 text-wvx-accent" />
                  <span>{out}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold "
              >
                Schedule Discovery Session <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Globe, Info, RotateCcw } from 'lucide-react';

const WEBSITE_HIGHLIGHTS = [
  {
    code: '01',
    title: 'Editorial Flagship Home',
    desc: 'Refined light hero, grooming menu, academy section, and instant slot booking CTAs.',
  },
  {
    code: '02',
    title: 'Style Gallery & AI Portal',
    desc: 'Filterable style lookbook (Short/Medium/Long), AI style preview portal, and saved customer looks.',
  },
  {
    code: '03',
    title: 'Slot Picker Booking Engine',
    desc: 'Interactive barber & time-slot reservation workflow built for multi-branch grooming studios.',
  },
  {
    code: '04',
    title: 'Staff & Admin Command Views',
    desc: 'Dedicated staff session panel alongside an admin analytics, booking, and roster console.',
  },
];

const STITCH_SOURCE_URL =
  'https://stitch.google.com/preview/7856105092621489886?node-id=80f78fc77dab4673b8e20514064ce3b8';

export function WebsitePrototypeShowcase() {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="surface-panel rounded-3xl overflow-hidden border border-wvx-border-strong">
      {/* Toolbar */}
      <div className="px-6 py-4 bg-wvx-elevated border-b border-wvx-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-wvx-chip-bg border border-wvx-chip-border text-wvx-accent">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-wvx-accent">
              Interactive Multi-Portal Website Prototype
            </div>
            <h3 className="font-display text-lg font-semibold text-wvx-text">
              Hii-Hair — Luxury Grooming Website &amp; Booking Platform
            </h3>
          </div>
          <span className="rounded-md px-2.5 py-0.5 font-mono text-[10px] uppercase sample-chip">
            Web Concept · 7 Pages
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1.5 text-xs font-medium text-wvx-secondary hover:text-wvx-text hover:border-wvx-accent/50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Site
          </button>
          <a
            href={STITCH_SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1.5 text-xs font-medium text-wvx-secondary hover:text-wvx-text hover:border-wvx-accent/50 transition-colors"
          >
            Stitch Design <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="/prototypes/hii-hair-web.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-future px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
          >
            Full Window <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive Highlights Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 md:p-5 bg-wvx-surface border-b border-wvx-border">
        {WEBSITE_HIGHLIGHTS.map((item) => (
          <div
            key={item.code}
            className="rounded-xl border border-wvx-border bg-wvx-input p-3.5 space-y-1"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-wvx-text">
              <span className="font-mono text-wvx-accent">{item.code}</span>
              <span>{item.title}</span>
            </div>
            <p className="text-[11px] text-wvx-muted leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Widescreen Browser Prototype Frame */}
      <div className="bg-wvx-canvas-alt p-2 sm:p-4">
        <iframe
          key={reloadKey}
          src="/prototypes/hii-hair-web.html"
          title="Hii-Hair Luxury Grooming Website Interactive Prototype"
          className="w-full h-[780px] sm:h-[820px] rounded-2xl border border-wvx-border bg-transparent"
        />
      </div>

      {/* Bottom Disclaimer + CTA Bar */}
      <div className="px-6 py-4 bg-wvx-surface border-t border-wvx-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-xs text-wvx-muted">
          <Info className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
          <span>
            Sample multi-page web platform imported from Stitch project{' '}
            <code className="font-mono text-wvx-secondary">7856105092621489886</code>. Switch
            Desktop, Tablet, or Mobile width and jump across all 7 portals above.
          </span>
        </div>
        <Link
          to="/request-demo?product=Custom+Website+%26+Web+Portal"
          className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-future px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
        >
          Request Similar Web Platform <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}


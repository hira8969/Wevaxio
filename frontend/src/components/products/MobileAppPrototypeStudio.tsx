import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ExternalLink,
  Info,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export type MobileAppId = 'ridenova' | 'friendlysalary';

interface MobileAppSpec {
  id: MobileAppId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  stageTag: string;
  url: string;
  screenSummaryTitle: string;
  summary: string;
  journeys: Array<{ title: string; desc: string }>;
  metaTitle: string;
  metaGrid: Array<{ label: string; value: string; highlight?: boolean }>;
  metaHint: string;
  disclaimer: string;
  demoProduct: string;
  externalRefUrl?: string;
  externalRefLabel?: string;
}

const MOBILE_APPS: Record<MobileAppId, MobileAppSpec> = {
  ridenova: {
    id: 'ridenova',
    tabLabel: 'RideNova · Mobility & Driver',
    eyebrow: 'Interactive Mobility & Driver Prototype',
    title: 'RideNova — Rider & Driver App UX',
    stageTag: 'Concept Prototype · 15 Screens',
    url: '/prototypes/ridenova-app.html',
    screenSummaryTitle: '10 Rider + 5 Driver Interactive Screens',
    summary:
      'Switch between Rider App (full Dark & Light Stitch screens) and Driver Partner App flows. Tap buttons inside the phone screen or jump across screens from the chips above.',
    journeys: [
      {
        title: 'Splash & Auth Onboarding',
        desc: 'Quantum Core animated launch screen, phone OTP sign-in, Google & Apple SSO options, and partner toggle.',
      },
      {
        title: 'Home Map, Ride Select & Booking',
        desc: 'Live city map shortcuts, tier/fare selection, wallet bar, and instant ride booking confirmation.',
      },
      {
        title: 'Live Tracking, Payment & Wallet',
        desc: 'Driver ETA tracking map, Safety Toolkit & Share Trip actions, multi-rail payment (UPI, Card, Wallet), and ride history.',
      },
      {
        title: 'Driver Partner Flow (5 Screens)',
        desc: 'Driver login, Online/Offline duty dashboard, Ride Request accept/reject card, route navigation, and earnings breakdown.',
      },
    ],
    metaTitle: 'Prototype Coverage',
    metaGrid: [
      { label: 'Rider Screens', value: '10 (Dark & Light)', highlight: true },
      { label: 'Driver Screens', value: '5 Partner Flows' },
    ],
    metaHint:
      'Dark / Light theme automatically switches Rider screens between native Stitch Dark and Light modes, or toggle directly inside the stage.',
    disclaimer:
      'All fares, map routes, ETA timers, wallet balances, and driver earnings are illustrative Stitch UI concept samples only.',
    demoProduct: 'RideNova Mobility App Prototype',
    externalRefUrl:
      'https://stitch.google.com/preview/17183310143589178390?node-id=9b1aad43fc2f43d888997ad4d78d2171',
    externalRefLabel: 'Source Design in Stitch',
  },
  friendlysalary: {
    id: 'friendlysalary',
    tabLabel: 'FriendlySalary · FinTech App',
    eyebrow: 'Interactive FinTech Application Prototype',
    title: 'FriendlySalary — Customer App UX',
    stageTag: 'Concept Prototype · Sample Data',
    url: '/prototypes/friendlysalary-app.html',
    screenSummaryTitle: '17 Interactive Mobile Screens',
    summary:
      'Explore the end-to-end salary advance customer journey inside the interactive device frame. Use the quick-jump chips across the top or tap directly inside the phone screen.',
    journeys: [
      {
        title: 'Eligibility Score & EMI Calculator',
        desc: 'Interactive salary & age eligibility check with animated SVG gauge plus live amount/tenure sliders.',
      },
      {
        title: 'Multi-Method Auth + 2FA',
        desc: 'Simulated Google OAuth consent, +91 mobile validation, SMS autofill OTP (sample code: 4826), and 2FA verification.',
      },
      {
        title: '6-Step Onboarding & Application',
        desc: 'Basic profile, income/EMI verification, DigiLocker / Video KYC UI, bank statement check, and dynamic offer sheet.',
      },
      {
        title: 'Repayment & Security Controls',
        desc: 'Active loan tracker, UPI / net-banking checkout preview, active device session list, and light/dark UI toggle.',
      },
    ],
    metaTitle: 'Prototype Test Controls',
    metaGrid: [
      { label: 'Demo Mobile', value: '+91 9876543210' },
      { label: 'Sample OTP', value: '4826', highlight: true },
    ],
    metaHint:
      'Dark / Light theme automatically syncs with your WEVAXIO theme toggle, or use the button inside the prototype stage.',
    disclaimer:
      'All numbers, KYC prompts, bank statement figures, and rates are illustrative UI samples only for interactive prototype evaluation.',
    demoProduct: 'FriendlySalary Mobile App Prototype',
  },
};

interface MobileAppPrototypeStudioProps {
  initialApp?: MobileAppId;
}

export function MobileAppPrototypeStudio({
  initialApp = 'ridenova',
}: MobileAppPrototypeStudioProps) {
  const { theme } = useTheme();
  const [selectedApp, setSelectedApp] = useState<MobileAppId>(initialApp);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const initialThemeRef = useRef(theme);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setSelectedApp(initialApp);
  }, [initialApp]);

  const active = MOBILE_APPS[selectedApp];

  const syncTheme = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage({ type: 'wvx-theme', theme }, window.location.origin);
    }
  }, [theme]);

  useEffect(() => {
    syncTheme();
  }, [syncTheme, selectedApp]);

  function handleSelectApp(id: MobileAppId) {
    initialThemeRef.current = theme;
    setSelectedApp(id);
    setReloadKey((k) => k + 1);
  }

  return (
    <div className="surface-panel rounded-3xl overflow-hidden border border-wvx-border-strong">
      {/* Studio Header + App Selector */}
      <div className="px-6 py-4 bg-wvx-elevated border-b border-wvx-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/15 border border-wvx-accent/35 text-wvx-accent">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-wvx-accent">
              {active.eyebrow}
            </div>
            <h3 className="font-display text-lg font-semibold text-wvx-text">{active.title}</h3>
          </div>
          <span className="rounded-md px-2.5 py-0.5 font-mono text-[10px] uppercase sample-chip">
            {active.stageTag}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-wvx-border bg-wvx-surface p-1 gap-1">
            {(Object.keys(MOBILE_APPS) as MobileAppId[]).map((appId) => {
              const item = MOBILE_APPS[appId];
              const isActive = appId === selectedApp;
              return (
                <button
                  key={appId}
                  type="button"
                  onClick={() => handleSelectApp(appId)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${isActive
                    ? 'bg-gradient-future text-white'
                    : 'text-wvx-muted hover:text-wvx-text'
                    }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              initialThemeRef.current = theme;
              setReloadKey((k) => k + 1);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1.5 text-xs font-medium text-wvx-secondary hover:text-wvx-text hover:border-wvx-accent/50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <a
            href={`${active.url}?theme=${theme}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-future px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
          >
            Full View <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Split Showcase */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        {/* Left Architecture & Guided Walkthrough Column */}
        <div className="xl:col-span-4 p-6 md:p-7 border-b xl:border-b-0 xl:border-r border-wvx-border flex flex-col justify-between gap-6 bg-wvx-surface">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-wvx-lavender">
                {active.screenSummaryTitle}
              </div>
              <p className="text-sm text-wvx-secondary leading-relaxed">{active.summary}</p>
            </div>

            <div className="space-y-3">
              {active.journeys.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-wvx-border bg-wvx-input p-3.5 space-y-1"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-wvx-text">
                    <span className="font-mono text-wvx-accent">0{idx + 1}</span>
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-wvx-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-wvx-border bg-wvx-elevated p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-wvx-text">
                <ShieldCheck className="w-4 h-4 text-wvx-accent" />
                <span>{active.metaTitle}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-wvx-muted">
                {active.metaGrid.map((m) => (
                  <div key={m.label}>
                    <div className="text-[10px] font-mono uppercase">{m.label}</div>
                    <div
                      className={`font-mono font-medium ${m.highlight ? 'text-wvx-accent font-semibold' : 'text-wvx-text'
                        }`}
                    >
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-wvx-subtle leading-relaxed">{active.metaHint}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-wvx-border p-3.5 flex items-start gap-2.5 text-[11px] text-wvx-muted leading-relaxed">
              <Info className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
              <span>{active.disclaimer}</span>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                to={`/request-demo?product=${encodeURIComponent(active.demoProduct)}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-future px-4 py-3 text-xs font-semibold text-white hover:brightness-110 transition-all"
              >
                Request Custom Mobile App Demo <ArrowUpRight className="w-4 h-4" />
              </Link>
              {active.externalRefUrl && (
                <a
                  href={active.externalRefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-wvx-border-strong px-4 py-2.5 text-xs font-medium text-wvx-secondary hover:text-wvx-text hover:border-wvx-accent/50 transition-colors"
                >
                  {active.externalRefLabel} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <Link
                to="/services/mobile-application-development"
                className="inline-flex items-center justify-center rounded-xl border border-wvx-border px-4 py-2.5 text-xs font-medium text-wvx-muted hover:text-wvx-text hover:border-wvx-accent/50 transition-colors"
              >
                Explore Mobile App Engineering →
              </Link>
            </div>
          </div>
        </div>

        {/* Right Isolated Interactive Device Stage */}
        <div className="xl:col-span-8 bg-wvx-canvas-alt p-2 sm:p-4">
          <iframe
            key={`${selectedApp}-${reloadKey}`}
            ref={iframeRef}
            onLoad={syncTheme}
            src={`${active.url}?theme=${initialThemeRef.current}`}
            title={active.title}
            className="w-full h-[940px] sm:h-[980px] rounded-2xl border border-wvx-border bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}


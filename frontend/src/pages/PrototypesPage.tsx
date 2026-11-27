import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Globe, Info, Layers, Monitor, Smartphone } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import {
  type MobileAppId,
  MobileAppPrototypeStudio,
} from '@/components/products/MobileAppPrototypeStudio';
import { ProductPrototypeLab } from '@/components/products/ProductPrototypeLab';
import { WebsitePrototypeShowcase } from '@/components/products/WebsitePrototypeShowcase';
import type { ProductCategory } from '@/types/cms';

const CATEGORIES: Array<{ category: ProductCategory; name: string }> = [
  { category: 'CRM Software', name: 'WEVAXIO Pulse CRM' },
  { category: 'ERP Software', name: 'WEVAXIO Core ERP' },
  { category: 'School Management Software', name: 'WEVAXIO Campus Suite' },
  { category: 'E-Commerce Software', name: 'WEVAXIO Commerce OS' },
  { category: 'Inventory Management Software', name: 'WEVAXIO StockFlow' },
  { category: 'Billing & Accounting Software', name: 'WEVAXIO LedgerPro' },
  { category: 'HR Management Software', name: 'WEVAXIO PeopleHub' },
  { category: 'AI-Powered Software', name: 'WEVAXIO NeuralSuite AI' },
  { category: 'Custom Business Software', name: 'WEVAXIO Custom Forge' },
];

type PrototypeTrack = 'saas' | 'website' | 'mobile';

export function PrototypesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab');
  const initialTrack: PrototypeTrack =
    paramTab === 'mobile' || paramTab === 'website' ? paramTab : 'saas';
  const initialMobileApp: MobileAppId =
    searchParams.get('app') === 'friendlysalary' ? 'friendlysalary' : 'ridenova';
  const [track, setTrack] = useState<PrototypeTrack>(initialTrack);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = CATEGORIES[selectedIdx];

  useEffect(() => {
    const param = searchParams.get('tab');
    if (param === 'mobile' || param === 'website' || param === 'saas') {
      setTrack(param);
    }
  }, [searchParams]);

  function switchTrack(next: PrototypeTrack) {
    setTrack(next);
    setSearchParams(next === 'saas' ? {} : { tab: next });
  }

  return (
    <>
      <SeoHead
        title="Interactive Software, Website & Mobile App Prototypes | WEVAXIO"
        description="Explore interactive UI concept prototypes across WEVAXIO SaaS software suites, the Hii-Hair luxury website platform, and RideNova & FriendlySalary mobile applications."
      />
      <section className="pt-36 pb-14 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            <Layers className="w-4 h-4" /> WEVAXIO Prototype Lab
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Interactive Software, Website &amp; Mobile Prototypes
          </h1>
          <p className="max-w-3xl text-base md:text-lg text-wvx-secondary leading-relaxed">
            Test clickable interface concepts across all 9 WEVAXIO business SaaS modules, the
            7-portal Hii-Hair website platform, and our RideNova &amp; FriendlySalary mobile
            applications directly in your browser.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => switchTrack('saas')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                track === 'saas'
                  ? 'border-wvx-accent bg-wvx-elevated text-wvx-accent shadow-sm'
                  : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:border-wvx-accent hover:text-wvx-accent hover:bg-wvx-elevated'
              }`}
            >
              <Monitor className={`w-4 h-4 ${track === 'saas' ? 'text-wvx-accent' : 'text-wvx-muted'}`} />
              SaaS &amp; Business Software (9)
            </button>
            <button
              type="button"
              onClick={() => switchTrack('website')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                track === 'website'
                  ? 'border-wvx-accent bg-wvx-elevated text-wvx-accent shadow-sm'
                  : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:border-wvx-accent hover:text-wvx-accent hover:bg-wvx-elevated'
              }`}
            >
              <Globe className={`w-4 h-4 ${track === 'website' ? 'text-wvx-accent' : 'text-wvx-muted'}`} />
              Website Prototype · Hii-Hair (7 Pages)
            </button>
            <button
              type="button"
              onClick={() => switchTrack('mobile')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                track === 'mobile'
                  ? 'border-wvx-accent bg-wvx-elevated text-wvx-accent shadow-sm'
                  : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:border-wvx-accent hover:text-wvx-accent hover:bg-wvx-elevated'
              }`}
            >
              <Smartphone className={`w-4 h-4 ${track === 'mobile' ? 'text-wvx-accent' : 'text-wvx-muted'}`} />
              Mobile Apps (RideNova &amp; FriendlySalary)
            </button>
          </div>

          <div className="surface-panel rounded-xl p-4 flex items-start gap-3 text-xs md:text-sm text-wvx-secondary max-w-3xl">
            <Info className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
            <span>
              <strong>Pre-Release Concept Sandbox:</strong> All prototypes use illustrative local
              sample data to preview UX journeys for software products, websites, and mobile apps in
              active engineering or custom client scoping.
            </span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-wvx space-y-10">
          {track === 'saas' ? (
            <>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((item, idx) => (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-medium border transition-all duration-200 ${
                      selectedIdx === idx
                        ? 'border-wvx-accent bg-wvx-elevated text-wvx-accent shadow-sm'
                        : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:border-wvx-accent hover:text-wvx-accent hover:bg-wvx-elevated'
                    }`}
                  >
                    {item.category}
                  </button>
                ))}
              </div>

              <ProductPrototypeLab category={active.category} productName={active.name} />

              {/* Cross-link cards for Website & Mobile App Prototypes */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="surface-panel rounded-2xl p-6 flex flex-col justify-between gap-4 border border-wvx-border">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wvx-elevated border border-wvx-accent text-wvx-accent">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-wvx-accent">
                        Website Platform Prototype
                      </div>
                      <div className="font-display text-lg font-semibold text-wvx-text">
                        Hii-Hair Luxury Grooming Website (7 Portals)
                      </div>
                      <p className="text-xs text-wvx-muted mt-0.5">
                        Editorial flagship home, style gallery, slot booking flow, customer AI portal,
                        staff &amp; admin consoles.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      switchTrack('website');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="self-start inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2.5 text-xs font-semibold  hover:brightness-110 transition-all"
                  >
                    Launch Website Prototype <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="surface-panel rounded-2xl p-6 flex flex-col justify-between gap-4 border border-wvx-border">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wvx-elevated border border-wvx-accent text-wvx-accent">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-wvx-accent">
                        Mobile Application Prototypes
                      </div>
                      <div className="font-display text-lg font-semibold text-wvx-text">
                        RideNova Mobility &amp; FriendlySalary Customer Apps
                      </div>
                      <p className="text-xs text-wvx-muted mt-0.5">
                        Explore Rider + Driver dispatch workflows alongside 17-screen FinTech
                        onboarding, OTP, and KYC flows.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      switchTrack('mobile');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="self-start inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2.5 text-xs font-semibold  hover:brightness-110 transition-all"
                  >
                    Launch Mobile Prototypes <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : track === 'website' ? (
            <WebsitePrototypeShowcase />
          ) : (
            <MobileAppPrototypeStudio initialApp={initialMobileApp} />
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Link
              to="/products"
              className="text-sm font-medium text-wvx-accent hover:underline"
            >
              ← Return to Full Software Products Catalog
            </Link>
            <Link
              to={`/request-demo?product=${encodeURIComponent(
                track === 'mobile'
                  ? 'Mobile Application Development'
                  : track === 'website'
                    ? 'Custom Website & Web Portal'
                    : active.name
              )}`}
              className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110"
            >
              Request Custom Walkthrough <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

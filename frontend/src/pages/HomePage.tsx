import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  KeyRound,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { TechStackMarquee } from '@/components/home/TechStackMarquee';
import { ProductPrototypeLab } from '@/components/products/ProductPrototypeLab';
import { ProductShowcaseCarousel } from '@/components/products/ProductShowcaseCarousel';
import { TechnologyUniverseSection } from '@/components/universe/TechnologyUniverseSection';
import { resolveProjectVisualUrl } from '@/constants/portfolioVisuals';
import type { ProductCategory } from '@/types/cms';

const HeroCanvas3D = lazy(() =>
  import('@/components/3d/HeroCanvas3D').then((m) => ({ default: m.HeroCanvas3D }))
);
import { EnquiryForm } from '@/components/common/EnquiryForm';
import { SeoHead } from '@/components/common/SeoHead';
import { useSite } from '@/context/SiteContext';
import { api } from '@/lib/api';
import type {
  ProjectItem,
  ServiceItem,
  SoftwareProductItem,
  TestimonialItem,
} from '@/types/cms';

gsap.registerPlugin(ScrollTrigger);

const BUSINESS_PILLARS = [
  {
    icon: Boxes,
    title: 'Ready-Made Software Products',
    desc: 'CRM, ERP, School, E-Commerce, Inventory, Billing, HR, and AI business suites built on a unified MERN core.',
  },
  {
    icon: Cloud,
    title: 'Cloud SaaS Subscriptions',
    desc: 'Predictable monthly and annual SaaS plans with isolated tenant access and zero maintenance overhead.',
  },
  {
    icon: Code2,
    title: 'Custom Business Software',
    desc: 'Tailored full-stack platforms engineered specifically around your proprietary company workflows.',
  },
  {
    icon: KeyRound,
    title: 'Enterprise Software Licensing',
    desc: 'Private cloud or on-premise software licenses with security governance and dedicated SLA support.',
  },
];

const SECTORS = [
  'Retail & E-Commerce',
  'Education & Institutions',
  'Manufacturing & Distribution',
  'Healthcare & Clinics',
  'Financial Services',
  'Startups & SaaS',
  'Logistics & Supply Chain',
  'Enterprise Operations',
];

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Requirements & Domain Mapping',
    detail: 'Evaluate existing operations, SaaS module fit, licensing model, and system integrations.',
  },
  {
    step: '02',
    title: 'Solution Architecture & UX',
    detail: 'Configure multi-role permissions, data schemas, and accessible desktop/mobile workflows.',
  },
  {
    step: '03',
    title: 'Engineering & Configuration',
    detail: 'Deploy ready-made modules or build bespoke MERN software tailored to business rules.',
  },
  {
    step: '04',
    title: 'Security & Load Validation',
    detail: 'Execute automated API tests, RBAC audits, and database indexing checks before launch.',
  },
  {
    step: '05',
    title: 'Onboarding & Continuous Support',
    detail: 'Team training, production monitoring, software updates, and dedicated support desk.',
  },
];

export function HomePage() {
  const { settings } = useSite();
  const [products, setProducts] = useState<SoftwareProductItem[]>([]);
  const [protoCategory, setProtoCategory] = useState<ProductCategory>('CRM Software');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const processContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.allSettled([
      api.get<{ data: SoftwareProductItem[] }>('/products'),
      api.get<{ data: ServiceItem[] }>('/services'),
      api.get<{ data: ProjectItem[] }>('/projects'),
      api.get<{ data: TestimonialItem[] }>('/testimonials'),
    ]).then(([prodRes, srvRes, projRes, testRes]) => {
      if (prodRes.status === 'fulfilled') setProducts(prodRes.value.data.data);
      if (srvRes.status === 'fulfilled') setServices(srvRes.value.data.data);
      if (projRes.status === 'fulfilled') setProjects(projRes.value.data.data.slice(0, 4));
      if (testRes.status === 'fulfilled') setTestimonials(testRes.value.data.data);
    });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !processContainerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-step-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: processContainerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, processContainerRef);

    return () => ctx.revert();
  }, []);

  const activeService = services[selectedServiceIdx] || services[0];

  return (
    <>
      <SeoHead pageKey="home" />

      {/* 1. CINEMATIC 3D HERO */}
      <section className="relative min-h-[84vh] flex items-center pt-28 pb-16 overflow-hidden hairline-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-ambient"
        />

        <div className="container-wvx relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-7">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.035em] leading-[0.96] text-4xl sm:text-6xl lg:text-7xl text-wvx-text"
            >
              {settings.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="max-w-xl text-base md:text-lg leading-relaxed text-wvx-secondary"
            >
              {settings.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2.5 rounded-xl wvx-btn-primary px-6 py-3.5 text-sm font-semibold  shadow-xl  hover:brightness-110 active:scale-[0.97] transition-all"
              >
                <span>Explore Software Products</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/request-demo"
                className="wvx-btn-secondary inline-flex items-center rounded-xl px-6 py-3.5 text-sm active:scale-[0.97] transition-all"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4 text-wvx-accent" />
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] h-[300px] sm:h-[360px] lg:h-[420px]">
              <Suspense
                fallback={
                  <div className="h-full w-full flex items-center justify-center">
                    <div className="h-40 w-40 rounded-full border border-wvx-accent animate-pulse" />
                  </div>
                }
              >
                <HeroCanvas3D />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING STACK MARQUEE */}
      <TechStackMarquee />

      {/* 2. SOFTWARE PRODUCTS SUITE (9 CATEGORIES) */}
      <section className="py-24 border-t border-wvx-border bg-wvx-canvas">
        <div className="container-wvx space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-3">
                Software Product Suite
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-wvx-text">
                Business Software Built to Scale Operations
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-wvx-border px-4 py-2.5 text-sm font-medium text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
            >
              Browse All 9 Categories <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductShowcaseCarousel products={products} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.slice(0, 6).map((prod) => (
              <div
                key={prod._id}
                className="group relative cursor-pointer product-card surface-panel rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="product-card-category font-mono text-[11px]">
                      {prod.category}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                        prod.releaseStage === 'beta'
                          ? 'product-card-badge-beta'
                          : prod.releaseStage === 'waitlist'
                            ? 'product-card-badge-waitlist'
                            : 'product-card-badge-development'
                      }`}
                    >
                      {prod.releaseStage === 'beta'
                        ? 'Private Beta'
                        : prod.releaseStage === 'waitlist'
                          ? 'Custom Scope'
                          : 'In Development'}
                    </span>
                  </div>
                  <h3 className="product-card-title font-display text-xl font-semibold">
                    {prod.name}
                  </h3>
                  <p className="product-card-description text-sm leading-relaxed">
                    {prod.shortDescription}
                  </p>
                </div>

                <div className="product-card-footer pt-4 border-t flex items-center justify-between">
                  <Link
                    to={`/products/${prod.slug}`}
                    className="product-card-details text-xs font-semibold after:absolute after:inset-0 after:z-0"
                  >
                    Explore Module
                  </Link>
                  <Link
                    to={`/request-demo?product=${encodeURIComponent(prod.name)}`}
                    className="relative z-10 product-card-preview text-xs"
                  >
                    Request Preview →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Prototype Preview Bar */}
          <div className="pt-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-2">
                  Live Interface Sandboxes
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-wvx-text">
                  Try Interactive Product Prototypes
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/prototypes?tab=website"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-wvx-secondary hover:text-wvx-accent transition-colors"
                >
                  Website Prototype <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/prototypes?tab=mobile"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-wvx-secondary hover:text-wvx-accent transition-colors"
                >
                  Mobile App Prototypes (2) <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/prototypes"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-wvx-accent hover:underline"
                >
                  Open All Prototypes <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  'CRM Software',
                  'ERP Software',
                  'E-Commerce Software',
                  'Inventory Management Software',
                  'Billing & Accounting Software',
                  'AI-Powered Software',
                ] as ProductCategory[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProtoCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                    protoCategory === cat
                      ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                      : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <ProductPrototypeLab category={protoCategory} />
          </div>
        </div>
      </section>

      {/* 3. HOW WEVAXIO DELIVERS (BUSINESS MODEL) */}
      <section className="py-24 border-t border-wvx-border">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
              Our Solutions & Business Model
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-wvx-text">
              {settings.expertiseHeading}
            </h2>
            <p className="text-base text-wvx-muted leading-relaxed">{settings.expertiseSummary}</p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm font-medium text-wvx-accent hover:underline"
              >
                Explore All Solutions <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 text-sm font-medium text-wvx-accent hover:underline"
              >
                Pricing & Licensing <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BUSINESS_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="surface-panel rounded-2xl p-6 hover:border-wvx-accent transition-colors"
                >
                  <Icon className="w-5 h-5 text-wvx-accent mb-4" />
                  <h3 className="font-display text-lg font-semibold text-wvx-text">{item.title}</h3>
                  <p className="mt-2 text-sm text-wvx-muted leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SERVICES SHOWCASE */}
      <section className="py-24 border-t border-wvx-border bg-wvx-canvas">
        <div className="container-wvx space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-3">
                Engineering & Implementation Services
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-wvx-text">
                Custom Development & Support
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-wvx-border px-4 py-2.5 text-sm font-medium text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
            >
              View All Services <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {services.length > 0 && activeService && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 space-y-2.5">
                {services.map((srv, idx) => {
                  const selected = idx === selectedServiceIdx;
                  return (
                    <button
                      key={srv._id}
                      type="button"
                      onClick={() => setSelectedServiceIdx(idx)}
                      className={`w-full text-left rounded-xl px-5 py-4 border transition-all flex items-center justify-between gap-4 ${
                        selected
                          ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                          : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:border-wvx-border hover:text-wvx-text'
                      }`}
                    >
                      <div>
                        <div className="font-mono text-[11px] text-wvx-accent">0{idx + 1}</div>
                        <div className="font-display text-lg font-medium mt-0.5">{srv.title}</div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          selected ? 'translate-x-1 text-wvx-accent' : 'text-wvx-muted'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 surface-panel rounded-2xl p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md px-3 py-1 font-mono text-xs sample-chip">
                      {activeService.category}
                    </span>
                    <span className="font-mono text-xs text-wvx-muted">
                      Architecture · {activeService.layoutVariant}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-wvx-text">
                    {activeService.title}
                  </h3>
                  <p className="text-base text-wvx-secondary leading-relaxed">
                    {activeService.fullDescription}
                  </p>

                  {activeService.deliverables.length > 0 && (
                    <div className="pt-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-3">
                        Core Deliverables
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeService.deliverables.map((del) => (
                          <div key={del} className="flex items-center gap-2 text-sm text-wvx-secondary">
                            <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-8 mt-8 border-t border-wvx-border flex flex-wrap items-center gap-3">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110 transition-all"
                  >
                    Explore {activeService.title} <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(activeService.title)}`}
                    className="wvx-btn-secondary inline-flex items-center rounded-xl px-5 py-3 text-sm"
                  >
                    Request Scope Quote
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE STRIP */}
      <section className="py-20 border-t border-wvx-border">
        <div className="container-wvx space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-2">
                Cross-Industry Platforms
              </div>
              <h2 className="font-display text-3xl font-semibold text-wvx-text">
                Industries We Serve
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-wvx-accent hover:underline"
            >
              Explore Sector Solutions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {SECTORS.map((sec) => (
              <Link
                key={sec}
                to="/industries"
                className="rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
              >
                {sec}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. WEVAXIO — THE TECHNOLOGY UNIVERSE */}
      <TechnologyUniverseSection compact />

      {/* 6. FEATURED CASE STUDIES */}
      <section className="py-24 border-t border-wvx-border bg-wvx-canvas">
        <div className="container-wvx space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-3">
                Portfolio & Architecture Blueprints
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-wvx-text">
                Selected Case Studies
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-wvx-border px-4 py-2.5 text-sm font-medium text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
            >
              View Full Portfolio <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {projects.map((proj, index) => {
              const colSpan = index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <Link
                  key={proj._id}
                  to={`/projects/${proj.slug}`}
                  className={`${colSpan} group surface-panel rounded-2xl overflow-hidden flex flex-col hover:border-wvx-accent transition-colors`}
                >
                  <ArtworkVisual
                    imageUrl={resolveProjectVisualUrl(proj.slug, proj.thumbnailUrl)}
                    overlay={false}
                    title={proj.title}
                    category={proj.category}
                    seedKey={proj.slug}
                    className="h-56 w-full"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs text-wvx-accent">{proj.clientLabel}</span>
                        {proj.isSample && (
                          <span className="rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider sample-chip">
                            Sample Concept
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl md:text-2xl font-semibold text-wvx-text group-hover:text-wvx-accent transition-colors">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-sm text-wvx-muted leading-relaxed">{proj.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-wvx-border">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-wvx-elevated px-2 py-1 font-mono text-[11px] text-wvx-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-wvx-accent">
                        Case Study <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. IMPLEMENTATION PROCESS */}
      <section ref={processContainerRef} className="py-24 border-t border-wvx-border">
        <div className="container-wvx space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-3">
                Delivery & Support Lifecycle
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-wvx-text">
                From Deployment Strategy to Long-Term Support
              </h2>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 text-sm font-medium text-wvx-accent hover:underline"
            >
              Compare Pricing & Licensing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="process-step-card surface-panel rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="font-mono text-xs text-wvx-accent">{stage.step}</div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-wvx-text">{stage.title}</h3>
                  <p className="mt-2 text-sm text-wvx-muted leading-relaxed">{stage.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VERIFIED TESTIMONIALS */}
      <section className="py-20 border-t border-wvx-border bg-wvx-canvas">
        <div className="container-wvx space-y-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent mb-3">
              Customer Trust
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-wvx-text">
              Verified Customer Voices
            </h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {testimonials.map((t) => (
                <figure
                  key={t._id}
                  className="dark surface-panel rounded-2xl p-7 flex flex-col justify-between space-y-6 text-wvx-text"
                >
                  <blockquote className="text-sm md:text-base text-wvx-secondary leading-relaxed">
                    &quot;{t.quote}&quot;
                  </blockquote>
                  <figcaption className="pt-4 border-t border-wvx-border">
                    <div className="font-display font-semibold text-wvx-text">{t.authorName}</div>
                    <div className="text-xs text-wvx-muted">
                      {t.authorTitle} · {t.companyName}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="dark surface-panel rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-wvx-text">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-wvx-accent">
                  <ShieldCheck className="w-4 h-4" /> Authentic Reviews Only
                </div>
                <h3 className="font-display text-xl font-semibold text-wvx-text">
                  Zero Fabricated Customer Reviews
                </h3>
                <p className="text-sm text-wvx-muted leading-relaxed">
                  WEVAXIO strictly publishes only verified testimonials approved by active
                  software customers and enterprise partners.
                </p>
              </div>
              <Link
                to="/request-demo"
                className="shrink-0 inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110 transition-all"
              >
                Schedule a Product Demo <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 9. DIRECT SALES & ENQUIRY */}
      <section className="py-24 border-t border-wvx-border">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
              Sales, Licensing & Support
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-wvx-text">
              {settings.contactHeading}
            </h2>
            <p className="text-base text-wvx-muted leading-relaxed">{settings.contactSubheading}</p>
            <div className="pt-2 flex items-center gap-3 text-xs text-wvx-secondary">
              <LifeBuoy className="w-4 h-4 text-wvx-accent" />
              <span>Cloud SaaS · On-Premise Licensing · Custom Engineering</span>
            </div>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm sourcePage="/home" compact />
          </div>
        </div>
      </section>
    </>
  );
}

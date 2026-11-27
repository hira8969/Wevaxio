import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { EnquiryForm } from '@/components/common/EnquiryForm';
import { SeoHead } from '@/components/common/SeoHead';
import { MobileAppPrototypeStudio } from '@/components/products/MobileAppPrototypeStudio';
import { WebsitePrototypeShowcase } from '@/components/products/WebsitePrototypeShowcase';
import { ServiceVariantVisual } from '@/components/services/ServiceVariantVisual';
import { useSite } from '@/context/SiteContext';
import { api } from '@/lib/api';
import type { ServiceItem } from '@/types/cms';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { getWhatsAppUrl } = useSite();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setNotFound(false);
    api
      .get<{ data: ServiceItem }>(`/services/${slug}`)
      .then((res) => setService(res.data.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container-wvx pt-36 pb-24">
        <div className="h-64 rounded-2xl surface-panel animate-pulse" />
      </div>
    );
  }

  if (notFound || !service) {
    return (
      <div className="container-wvx pt-36 pb-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-wvx-text">Service Not Found</h1>
        <Link to="/services" className="inline-flex items-center gap-2 text-wvx-accent">
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={service.seo?.title || `${service.title} | WEVAXIO`}
        description={service.seo?.description || service.shortDescription}
        ogImage={service.seo?.ogImage || service.heroImage}
      />

      <section className="pt-36 pb-20 border-b border-wvx-border hairline-grid">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-mono text-wvx-muted hover:text-wvx-accent"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Services
            </Link>
            <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
              {service.category}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-wvx-text">
              {service.title}
            </h1>
            {service.tagline && (
              <p className="text-lg font-medium text-wvx-accent">{service.tagline}</p>
            )}
            <p className="text-base text-wvx-secondary leading-relaxed max-w-2xl">
              {service.fullDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#service-enquiry"
                className="rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110 transition-all"
              >
                Request Scope & Proposal
              </a>
              <a
                href={getWhatsAppUrl(`Hello WEVAXIO, I want to discuss ${service.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="wvx-btn-secondary inline-flex items-center rounded-xl px-5 py-3 text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-wvx-accent" /> Discuss on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceVariantVisual
              variant={service.layoutVariant}
            />
          </div>
        </div>
      </section>

      {/* Benefits & Deliverables */}
      <section className="py-20 border-b border-wvx-border">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl font-semibold text-wvx-text">Key Benefits</h2>
            <div className="space-y-4">
              {service.benefits.map((b) => (
                <div key={b.title} className="surface-panel rounded-2xl p-6 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-wvx-text">{b.title}</h3>
                  <p className="text-sm text-wvx-muted leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="surface-panel rounded-2xl p-7 space-y-5">
              <h2 className="font-display text-xl font-semibold text-wvx-text">
                Typical Deliverables
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-wvx-secondary">
                    <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-wvx-border">
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-2.5">
                  Core Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1 font-mono text-xs text-wvx-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Application Interactive Prototype Showcase */}
      {(service.layoutVariant === 'kinetic-mobile' || service.slug.includes('mobile')) && (
        <section className="py-20 border-b border-wvx-border">
          <div className="container-wvx space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-wvx-accent">
                Application Prototype Showcase
              </div>
              <h2 className="font-display text-3xl font-semibold text-wvx-text">
                Test End-to-End Mobile App Prototypes in Your Browser
              </h2>
              <p className="text-sm text-wvx-muted leading-relaxed">
                Switch between the RideNova Mobility (Rider + Driver Partner) app and the
                17-screen FriendlySalary customer app prototype directly in interactive device
                frames.
              </p>
            </div>
            <MobileAppPrototypeStudio initialApp="ridenova" />
          </div>
        </section>
      )}

      {/* Website & Portal Interactive Prototype Showcase */}
      {(service.layoutVariant === 'spatial-web' || service.slug.includes('website')) && (
        <section className="py-20 border-b border-wvx-border">
          <div className="container-wvx space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-wvx-accent">
                Website &amp; Portal Prototype Showcase
              </div>
              <h2 className="font-display text-3xl font-semibold text-wvx-text">
                Explore a Complete Multi-Portal Website in Your Browser
              </h2>
              <p className="text-sm text-wvx-muted leading-relaxed">
                Preview the Hii-Hair Luxury Grooming web flagship—spanning marketing landing page,
                filterable style lookbook, appointment slot booking, customer AI preview portal, and
                staff/admin command consoles across Desktop, Tablet, and Mobile viewports.
              </p>
            </div>
            <WebsitePrototypeShowcase />
          </div>
        </section>
      )}

      {/* Tailored Process */}
      {service.processSteps.length > 0 && (
        <section className="py-20 border-b border-wvx-border bg-wvx-canvas">
          <div className="container-wvx space-y-8">
            <h2 className="font-display text-3xl font-semibold text-wvx-text">
              Execution Workflow
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.processSteps.map((step) => (
                <div key={step.stepNumber} className="surface-panel rounded-2xl p-6 space-y-3">
                  <div className="font-mono text-xs text-wvx-accent">{step.stepNumber}</div>
                  <h3 className="font-display text-lg font-semibold text-wvx-text">{step.title}</h3>
                  <p className="text-sm text-wvx-muted leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service Enquiry Section */}
      <section id="service-enquiry" className="py-20">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
              Service Enquiry
            </div>
            <h2 className="font-display text-3xl font-semibold text-wvx-text">
              Discuss {service.title}
            </h2>
            <p className="text-sm text-wvx-muted leading-relaxed">
              Tell us about your objectives, integrations, and timeline. Our engineering team will
              prepare an architectural response.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultService={service.title} sourcePage={`/services/${service.slug}`} />
          </div>
        </div>
      </section>
    </>
  );
}


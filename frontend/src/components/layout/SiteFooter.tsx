import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { toast } from 'sonner';
import { WevaxioLogo } from '@/components/common/WevaxioLogo';
import { useSite } from '@/context/SiteContext';
import { api, getApiErrorMessage } from '@/lib/api';

export function SiteFooter() {
  const { settings, getWhatsAppUrl } = useSite();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.post<{ data: { message: string } }>('/newsletter', {
        email: email.trim(),
        source: 'footer',
      });
      setSubscribed(true);
      setEmail('');
      toast.success(res.data.data.message);
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Unable to subscribe right now.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="dark relative border-t border-wvx-border bg-wvx-canvas text-wvx-text overflow-hidden">
      <div className="container-wvx">
        {/* Top Conversion Strip (Structured Product-Studio Callout) */}
        <div className="py-12 border-b border-wvx-border flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-wvx-accent" />
              Software Engineering · SaaS &amp; Custom Solutions
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-wvx-text">
              Engineering digital products and platforms that move businesses forward.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/request-demo"
              className="wvx-btn-primary rounded-xl px-5 py-3 text-sm active:scale-[0.98]"
            >
              Request a Demo <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="wvx-btn-secondary rounded-xl px-5 py-3 text-sm"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Main Enterprise Sitemap + Contact Office Grid */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-wvx-border">
          {/* Brand, Dispatch Form & Socials */}
          <div className="lg:col-span-4 space-y-6">
            <WevaxioLogo size="lg" />
            <p className="text-sm text-wvx-muted leading-relaxed max-w-sm">
              {settings.footerDescription}
            </p>

            {(settings.socialLinks || []).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {settings.socialLinks.map((soc) => (
                  <a
                    key={soc.platform}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1.5 text-xs font-medium text-wvx-secondary hover:border-wvx-accent/60 hover:text-wvx-accent transition-colors"
                  >
                    {soc.platform}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}

            <div className="pt-1">
              <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent mb-2">
                Product &amp; Release Updates
              </div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-sm">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="work@company.com"
                  className="flex-1 rounded-xl border border-wvx-border bg-wvx-surface px-3.5 py-2.5 text-sm text-wvx-text placeholder:text-wvx-subtle focus:border-wvx-accent focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="wvx-btn-primary rounded-xl px-4 py-2.5 text-xs disabled:opacity-60"
                >
                  {subscribed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Joined
                    </>
                  ) : submitting ? (
                    'Joining...'
                  ) : (
                    <>
                      Subscribe <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* 3 Structured Navigation Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {(settings.footerColumns || []).map((col) => (
              <div key={col.heading} className="space-y-3.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-wvx-text font-semibold">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-wvx-muted hover:text-wvx-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Direct Studio Desk & Registered Office Panel */}
          <div className="lg:col-span-3">
            <div className="surface-panel rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                <Building2 className="w-3.5 h-3.5" /> Engineering Headquarters
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-wvx-muted">
                  <MapPin className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{settings.address}</span>
                </div>

                {settings.officeHours && (
                  <div className="flex items-center gap-2.5 text-wvx-subtle text-xs">
                    <Clock className="w-3.5 h-3.5 text-wvx-accent shrink-0" />
                    <span>{settings.officeHours}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-wvx-border space-y-2.5">
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 text-wvx-secondary hover:text-wvx-accent transition-colors"
                  >
                    <Mail className="w-4 h-4 text-wvx-accent shrink-0" />
                    <span className="truncate">{settings.email}</span>
                  </a>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 text-wvx-secondary hover:text-wvx-accent transition-colors"
                  >
                    <Phone className="w-4 h-4 text-wvx-accent shrink-0" />
                    <span className="font-mono">{settings.phone}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-wvx-secondary hover:text-wvx-accent transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-wvx-accent shrink-0" />
                    <span>WhatsApp Studio Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Copyright & Compliance Bar (No oversized watermark) */}
        <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-wvx-subtle">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-wvx-muted font-medium">{settings.copyrightText}</span>
            <span className="hidden sm:inline text-wvx-border-strong">·</span>
            <span>{settings.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link to="/technologies" className="hover:text-wvx-text transition-colors">
              Technology Universe
            </Link>
            <Link to="/prototypes" className="hover:text-wvx-text transition-colors">
              Prototypes
            </Link>
            <Link to="/pricing" className="hover:text-wvx-text transition-colors">
              Pricing
            </Link>
            <Link to="/privacy" className="hover:text-wvx-text transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-wvx-text transition-colors">
              Terms &amp; Conditions
            </Link>
            <a href="/sitemap.xml" className="hover:text-wvx-text transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

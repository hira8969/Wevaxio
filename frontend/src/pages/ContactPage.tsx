import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '@/components/common/EnquiryForm';
import { SeoHead } from '@/components/common/SeoHead';
import { useSite } from '@/context/SiteContext';

export function ContactPage() {
  const { settings, getWhatsAppUrl } = useSite();
  const [params] = useSearchParams();
  const initialService = params.get('service') || 'AI & Machine Learning';

  return (
    <>
      <SeoHead pageKey="contact" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx max-w-4xl space-y-5">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Contact Studio
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            {settings.contactHeading}
          </h1>
          <p className="text-lg text-wvx-secondary leading-relaxed">{settings.contactSubheading}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <EnquiryForm defaultService={initialService} sourcePage="/contact" />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <a
              href={getWhatsAppUrl(`Hello WEVAXIO, I'd like to discuss ${initialService}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-panel rounded-2xl p-6 flex items-center gap-4 hover:border-wvx-accent transition-colors"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-wvx-elevated text-wvx-accent border border-wvx-accent">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-wvx-accent">WhatsApp Direct</div>
                <div className="font-display text-lg font-semibold text-wvx-text mt-0.5">
                  Chat With Our Team
                </div>
                <div className="text-xs text-wvx-muted mt-0.5">{settings.phone}</div>
              </div>
            </a>

            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="surface-panel rounded-2xl p-6 flex items-center gap-4 hover:border-wvx-accent transition-colors"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-wvx-elevated text-wvx-accent border border-wvx-accent">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-wvx-accent">Phone Line</div>
                <div className="font-display text-lg font-semibold text-wvx-text mt-0.5">
                  {settings.phone}
                </div>
                <div className="text-xs text-wvx-muted mt-0.5 inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {settings.officeHours}
                </div>
              </div>
            </a>

            <a
              href={`mailto:${settings.email}`}
              className="surface-panel rounded-2xl p-6 flex items-center gap-4 hover:border-wvx-border transition-colors"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-wvx-elevated text-wvx-accent border border-wvx-accent">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-wvx-accent">Email Desk</div>
                <div className="font-display text-lg font-semibold text-wvx-text mt-0.5">
                  {settings.email}
                </div>
              </div>
            </a>

            <div className="surface-panel rounded-2xl p-6 flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-wvx-elevated text-wvx-secondary border border-wvx-border">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-xs text-wvx-muted">Studio Address</div>
                <div className="text-sm text-wvx-secondary leading-relaxed mt-1">
                  {settings.address}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


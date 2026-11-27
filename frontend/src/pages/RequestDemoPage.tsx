import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Loader2, MessageCircle, MonitorPlay } from 'lucide-react';
import { toast } from 'sonner';
import { SeoHead } from '@/components/common/SeoHead';
import { useSite } from '@/context/SiteContext';
import { api, getApiErrorMessage } from '@/lib/api';
import type { SoftwareProductItem } from '@/types/cms';

const FALLBACK_PRODUCTS = [
  'WEVAXIO Pulse CRM',
  'WEVAXIO Core ERP',
  'WEVAXIO Campus Suite (School Management)',
  'WEVAXIO Commerce OS',
  'WEVAXIO StockFlow (Inventory)',
  'WEVAXIO LedgerPro (Billing & Accounting)',
  'WEVAXIO PeopleHub (HR Management)',
  'WEVAXIO NeuralSuite AI',
  'WEVAXIO Custom Forge (Custom Business Software)',
];

export function RequestDemoPage() {
  const { getWhatsAppUrl } = useSite();
  const [params] = useSearchParams();
  const initialProduct = params.get('product') || FALLBACK_PRODUCTS[0];

  const [products, setProducts] = useState<string[]>(FALLBACK_PRODUCTS);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [productInterest, setProductInterest] = useState(initialProduct);
  const [deploymentPreference, setDeploymentPreference] = useState<
    'Cloud SaaS' | 'On-Premise License' | 'Custom Build'
  >('Cloud SaaS');
  const [teamSize, setTeamSize] = useState('10–50 users');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    api
      .get<{ data: SoftwareProductItem[] }>('/products')
      .then((res) => {
        if (res.data.data.length > 0) {
          setProducts(res.data.data.map((p) => p.name));
        }
      })
      .catch(() => undefined);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post<{ data: { id: string; message: string } }>('/demos', {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim(),
        productInterest,
        deploymentPreference,
        teamSize,
        preferredDate,
        notes: notes.trim(),
      });
      setSubmittedId(res.data.data.id);
      toast.success(res.data.data.message);
      setFullName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setNotes('');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead pageKey="request-demo" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            <MonitorPlay className="w-4 h-4" /> Guided Product Walkthrough
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Request a Demo
          </h1>
          <p className="text-base md:text-lg text-wvx-secondary leading-relaxed">
            Schedule a technical walkthrough of any WEVAXIO software module, SaaS workspace, or
            custom enterprise architecture.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            {submittedId ? (
              <div className="surface-panel rounded-2xl p-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-wvx-accent mx-auto" />
                <h2 className="font-display text-2xl font-semibold text-wvx-text">
                  Demo Request Confirmed
                </h2>
                <p className="text-sm text-wvx-muted max-w-md mx-auto">
                  Reference <span className="font-mono text-wvx-accent">{submittedId}</span> has
                  been assigned to our solutions desk. We will confirm your session slot via email.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="wvx-btn-secondary rounded-xl px-4 py-2 text-sm"
                  >
                    Book Another Demo
                  </button>
                  <a
                    href={getWhatsAppUrl(`Hello WEVAXIO, I booked demo #${submittedId} for ${productInterest}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wvx-btn-secondary inline-flex items-center rounded-xl px-4 py-2 text-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Confirm via WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="surface-panel rounded-2xl p-6 md:p-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Software Product / Solution *
                    </label>
                    <select
                      value={productInterest}
                      onChange={(e) => setProductInterest(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    >
                      {products.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Deployment Model
                    </label>
                    <select
                      value={deploymentPreference}
                      onChange={(e) =>
                        setDeploymentPreference(
                          e.target.value as 'Cloud SaaS' | 'On-Premise License' | 'Custom Build'
                        )
                      }
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    >
                      <option value="Cloud SaaS">Cloud SaaS</option>
                      <option value="On-Premise License">On-Premise License</option>
                      <option value="Custom Build">Custom Build</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Team Size
                    </label>
                    <select
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    >
                      <option value="1–10 users">1–10 users</option>
                      <option value="10–50 users">10–50 users</option>
                      <option value="50–250 users">50–250 users</option>
                      <option value="250+ enterprise">250+ enterprise</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 text-sm text-wvx-text"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-wvx-secondary mb-1.5">
                    Specific Workflows or Questions
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share integration needs, modules of interest, or target rollout dates..."
                    className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-4 py-3 text-sm text-wvx-text"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-6 py-3 text-sm font-semibold  hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Scheduling...
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" /> Request Live Walkthrough
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-4">
            <div className="surface-panel rounded-2xl p-7 space-y-4">
              <h2 className="font-display text-xl font-semibold text-wvx-text">
                What Happens in a WEVAXIO Demo
              </h2>
              <ul className="space-y-3 text-sm text-wvx-secondary">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                  <span>Live architecture walkthrough tailored to your industry & user count.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                  <span>
                    Transparent preview of modules currently in beta or custom development.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                  <span>Clear comparison of Cloud SaaS vs On-Premise software licensing.</span>
                </li>
              </ul>
            </div>

            <a
              href={getWhatsAppUrl(`Hello WEVAXIO, I would like a product demo of ${productInterest}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-panel rounded-2xl p-6 flex items-center gap-4 hover:border-wvx-accent transition-colors"
            >
              <MessageCircle className="w-6 h-6 text-wvx-accent shrink-0" />
              <div>
                <div className="font-display font-semibold text-wvx-text">
                  Fast-Track via WhatsApp
                </div>
                <div className="text-xs text-wvx-muted mt-0.5">
                  Message our solutions desk directly to pick a time.
                </div>
              </div>
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}


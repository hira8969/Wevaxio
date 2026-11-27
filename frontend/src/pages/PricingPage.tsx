import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { SeoHead } from '@/components/common/SeoHead';
import { api, getApiErrorMessage } from '@/lib/api';
import type { PricingPlanItem } from '@/types/cms';

export function PricingPage() {
  const [plans, setPlans] = useState<PricingPlanItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [selectedPlan, setSelectedPlan] = useState<PricingPlanItem | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  useEffect(() => {
    api
      .get<{ data: PricingPlanItem[] }>('/pricing')
      .then((res) => setPlans(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setSubmitting(true);
    try {
      const orderType =
        selectedPlan.tierType === 'software_license'
          ? 'software_license'
          : selectedPlan.tierType === 'custom_enterprise'
            ? 'custom_implementation'
            : 'saas_subscription';

      const amount =
        selectedPlan.monthlyPrice === 0
          ? 0
          : billingCycle === 'annual'
            ? selectedPlan.annualPrice
            : selectedPlan.monthlyPrice;

      const res = await api.post<{ data: { orderNumber: string; message: string } }>('/orders', {
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        company: company.trim(),
        phone: phone.trim(),
        planId: selectedPlan._id,
        planName: selectedPlan.name,
        productName: selectedPlan.productName,
        orderType,
        billingCycle: selectedPlan.monthlyPrice === 0 ? 'one_time' : billingCycle,
        amount,
        currency: selectedPlan.currency,
        notes: notes.trim(),
      });
      setOrderSuccess(res.data.data.orderNumber);
      toast.success(res.data.data.message);
      setCustomerName('');
      setCustomerEmail('');
      setCompany('');
      setPhone('');
      setNotes('');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead pageKey="pricing" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Pricing, Subscriptions & Licensing
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Pricing & Plans
          </h1>
          <p className="max-w-3xl text-base md:text-lg text-wvx-secondary leading-relaxed">
            Flexible SaaS early-access reservations, enterprise on-premise licensing, and custom
            software engineering engagements managed transparently.
          </p>

          <div className="surface-panel rounded-xl p-4 flex items-start gap-3 text-xs md:text-sm text-wvx-secondary max-w-3xl">
            <Info className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
            <span>
              Submitting a plan request reserves early access or initiates a licensing quote with
              our onboarding desk—no automatic card charges occur before scope confirmation.
            </span>
          </div>

          <div className="inline-flex rounded-xl border border-wvx-border bg-wvx-surface p-1">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-wvx-elevated text-wvx-text'
                  : 'text-wvx-muted hover:text-wvx-text'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                billingCycle === 'annual'
                  ? 'bg-wvx-elevated text-wvx-text'
                  : 'text-wvx-muted hover:text-wvx-text'
              }`}
            >
              Annual Billing (Save ~20%)
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-96 rounded-2xl surface-panel animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {plans.map((plan) => {
                const price =
                  billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
                return (
                  <div
                    key={plan._id}
                    className={`surface-panel rounded-2xl p-6 flex flex-col justify-between space-y-6 ${
                      plan.highlighted ? 'border-wvx-accent ring-1 ring-wvx-accent' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-wvx-accent">
                          {plan.tierType.replace('_', ' ')}
                        </span>
                        <span className="rounded px-2 py-0.5 font-mono text-[10px] uppercase sample-chip">
                          {plan.availabilityStatus === 'pre_order'
                            ? 'Early Access'
                            : plan.availabilityStatus === 'custom_quote'
                              ? 'Custom Quote'
                              : 'Active'}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-display text-xl font-semibold text-wvx-text">
                          {plan.name}
                        </h2>
                        <div className="text-xs text-wvx-muted mt-0.5">{plan.productName}</div>
                      </div>

                      <div className="pt-2">
                        {price > 0 ? (
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-4xl font-bold text-wvx-text tabular-nums">
                              ${price}
                            </span>
                            <span className="text-xs text-wvx-muted">{plan.billingCycleLabel}</span>
                          </div>
                        ) : (
                          <div className="font-display text-2xl font-bold text-wvx-text">
                            Custom Quote
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-wvx-muted leading-relaxed">{plan.description}</p>

                      <ul className="space-y-2 pt-3 border-t border-wvx-border">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs text-wvx-secondary">
                            <CheckCircle2 className="w-3.5 h-3.5 text-wvx-accent shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlan(plan);
                        setOrderSuccess(null);
                      }}
                      className={`w-full rounded-xl py-3 text-xs font-semibold transition-all ${
                        plan.highlighted
                          ? 'wvx-btn-primary  hover:brightness-110'
                          : 'wvx-btn-secondary border-wvx-border text-wvx-text'
                      }`}
                    >
                      {plan.ctaLabel || 'Reserve Plan'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 bg-wvx-canvas/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-wvx-border bg-wvx-surface p-6 md:p-8 space-y-5 my-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-wvx-accent">{selectedPlan.productName}</div>
                <h2 className="font-display text-2xl font-semibold text-wvx-text mt-1">
                  {selectedPlan.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedPlan(null)}
                className="rounded-lg p-1.5 text-wvx-muted hover:text-wvx-text"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {orderSuccess ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-wvx-accent mx-auto" />
                <div className="font-display text-xl font-semibold text-wvx-text">
                  Request Logged ({orderSuccess})
                </div>
                <p className="text-sm text-wvx-muted">
                  Our SaaS & licensing team has recorded your reservation and will reach out to
                  finalize deployment setup.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="rounded-xl wvx-btn-primary px-5 py-2.5 text-sm font-medium "
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-3.5 py-2 text-sm text-wvx-text"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-3.5 py-2 text-sm text-wvx-text"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1">
                      Company
                    </label>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-3.5 py-2 text-sm text-wvx-text"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-wvx-secondary mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-3.5 py-2 text-sm text-wvx-text"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-wvx-secondary mb-1">
                    Deployment / Seat Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share target module, team seats, or licensing questions..."
                    className="w-full rounded-xl border border-wvx-border bg-wvx-surface px-3.5 py-2 text-sm text-wvx-text"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl wvx-btn-primary py-3 text-sm font-semibold  hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    'Submit Plan Reservation'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}


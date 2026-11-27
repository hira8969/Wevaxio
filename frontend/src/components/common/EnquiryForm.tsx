import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useSite } from '@/context/SiteContext';
import { api, getApiErrorMessage } from '@/lib/api';

interface EnquiryFormProps {
  defaultService?: string;
  sourcePage?: string;
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  'AI & Machine Learning',
  'Custom Software Development',
  'Website Development',
  'Mobile Application Development',
  'UI/UX & Product Design',
  'Cloud & Digital Solutions',
  'General Inquiry',
];

const BUDGET_OPTIONS = [
  'Exploring / Advisory',
  'Under ₹5 Lakhs',
  '₹5 Lakhs – ₹15 Lakhs',
  '₹15 Lakhs – ₹35 Lakhs',
  '₹35 Lakhs – ₹75 Lakhs',
  '₹75 Lakhs+',
];

export function EnquiryForm({
  defaultService = 'AI & Machine Learning',
  sourcePage = '/contact',
  compact = false,
}: EnquiryFormProps) {
  const { getWhatsAppUrl } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [budgetRange, setBudgetRange] = useState('₹5 Lakhs – ₹15 Lakhs');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please provide at least 10 characters describing your goals.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post<{ data: { id: string; message: string } }>('/enquiries', {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim(),
        serviceInterest,
        budgetRange,
        message: message.trim(),
        sourcePage,
      });
      setSubmittedId(res.data.data.id);
      toast.success(res.data.data.message);
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Failed to submit enquiry.');
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="surface-panel rounded-2xl p-8 text-center space-y-4">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-wvx-text">
          Enquiry Received
        </h3>
        <p className="text-sm text-wvx-muted max-w-md mx-auto leading-relaxed">
          Reference <span className="font-mono text-wvx-accent">{submittedId}</span> has been
          logged in our project desk. Our architectural lead will reach out within one business day.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSubmittedId(null)}
            className="rounded-xl border border-wvx-border px-4 py-2 text-sm text-wvx-secondary hover:bg-wvx-elevated"
          >
            Send Another Enquiry
          </button>
          <a
            href={getWhatsAppUrl(`Hello WEVAXIO, I just submitted enquiry #${submittedId} regarding ${serviceInterest}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600/15 border border-emerald-500/40 px-4 py-2 text-sm font-medium text-emerald-500 hover:bg-emerald-600/25"
          >
            <MessageCircle className="w-4 h-4" /> Continue on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-panel rounded-2xl p-6 md:p-8 space-y-5" noValidate>
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-wvx-accent bg-wvx-chip-bg px-4 py-3 text-sm text-wvx-chip-text"
        >
          {errorMsg}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`enq-name-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
            Full Name *
          </label>
          <input
            id={`enq-name-${sourcePage}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-2.5 text-sm text-wvx-text placeholder:text-wvx-subtle focus:border-wvx-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor={`enq-email-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
            Work Email *
          </label>
          <input
            id={`enq-email-${sourcePage}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-2.5 text-sm text-wvx-text placeholder:text-wvx-subtle focus:border-wvx-accent focus:outline-none"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`enq-phone-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id={`enq-phone-${sourcePage}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-2.5 text-sm text-wvx-text placeholder:text-wvx-subtle focus:border-wvx-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor={`enq-company-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
            Company / Organization
          </label>
          <input
            id={`enq-company-${sourcePage}`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-2.5 text-sm text-wvx-text placeholder:text-wvx-subtle focus:border-wvx-accent focus:outline-none"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor={`enq-service-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
            Service Focus
          </label>
          <select
            id={`enq-service-${sourcePage}`}
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-2.5 text-sm text-wvx-text focus:border-wvx-accent focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`enq-budget-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
            Estimated Scope
          </label>
          <select
            id={`enq-budget-${sourcePage}`}
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-2.5 text-sm text-wvx-text focus:border-wvx-accent focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`enq-msg-${sourcePage}`} className="block text-xs font-medium text-wvx-secondary mb-1.5">
          Project Brief *
        </label>
        <textarea
          id={`enq-msg-${sourcePage}`}
          required
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Outline your technical goals, timeline, and key workflows..."
          className="w-full rounded-xl border border-wvx-border bg-wvx-input px-4 py-3 text-sm text-wvx-text placeholder:text-wvx-subtle focus:border-wvx-accent focus:outline-none resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-future px-6 py-3 text-sm font-semibold text-white hover:brightness-110 active:scale-[0.97] disabled:opacity-60 transition-all"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Submit Project Enquiry
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl(`Hello WEVAXIO, I want to discuss ${serviceInterest}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-wvx-border px-4 py-2.5 text-xs font-medium text-wvx-secondary hover:border-emerald-500/50 hover:text-emerald-500 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-500" /> Instant WhatsApp Chat
        </a>
      </div>
    </form>
  );
}

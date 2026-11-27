import React, { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage } from '@/lib/api';
import type { PlanAvailability, PlanTierType, PricingPlanItem } from '@/types/cms';

const EMPTY_PLAN = {
  name: '',
  productName: 'WEVAXIO Suite',
  tierType: 'saas_subscription' as PlanTierType,
  monthlyPrice: 49,
  annualPrice: 39,
  currency: 'USD',
  billingCycleLabel: 'per workspace / month',
  description: '',
  featuresText: '',
  availabilityStatus: 'pre_order' as PlanAvailability,
  highlighted: false,
  ctaLabel: 'Reserve Early Access',
  status: 'published' as 'draft' | 'published',
};

export function PricingModule() {
  const [plans, setPlans] = useState<PricingPlanItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PLAN);

  const load = async () => {
    const res = await api.get<{ data: PricingPlanItem[] }>('/admin/pricing');
    setPlans(res.data.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      productName: form.productName,
      tierType: form.tierType,
      monthlyPrice: Number(form.monthlyPrice),
      annualPrice: Number(form.annualPrice),
      currency: form.currency,
      billingCycleLabel: form.billingCycleLabel,
      description: form.description,
      features: form.featuresText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      availabilityStatus: form.availabilityStatus,
      highlighted: form.highlighted,
      ctaLabel: form.ctaLabel,
      status: form.status,
    };

    try {
      if (editingId) {
        await api.put(`/admin/pricing/${editingId}`, payload);
        toast.success('Pricing plan updated');
      } else {
        await api.post('/admin/pricing', payload);
        toast.success('Pricing plan created');
      }
      setShowForm(false);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/pricing/${id}`);
    toast.success('Pricing plan removed');
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-semibold text-wvx-text">
          Product Pricing & Licensing Plans ({plans.length})
        </h2>
        <button
          type="button"
          aria-label="Create pricing plan"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_PLAN);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
        >
          <Plus className="w-4 h-4" /> New Plan
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Plan Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              required
              placeholder="Product / Suite Name"
              value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <select
              value={form.tierType}
              onChange={(e) => setForm({ ...form, tierType: e.target.value as PlanTierType })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="saas_subscription">SaaS Subscription</option>
              <option value="software_license">Software License</option>
              <option value="custom_enterprise">Custom Enterprise</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="number"
              min={0}
              placeholder="Monthly Price"
              value={form.monthlyPrice}
              onChange={(e) => setForm({ ...form, monthlyPrice: Number(e.target.value) })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              type="number"
              min={0}
              placeholder="Annual Price"
              value={form.annualPrice}
              onChange={(e) => setForm({ ...form, annualPrice: Number(e.target.value) })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <select
              value={form.availabilityStatus}
              onChange={(e) =>
                setForm({ ...form, availabilityStatus: e.target.value as PlanAvailability })
              }
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="pre_order">Early Access / Pre-Order</option>
              <option value="custom_quote">Custom Quote</option>
              <option value="available">Available</option>
            </select>
            <input
              placeholder="CTA Button Label"
              value={form.ctaLabel}
              onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <textarea
            required
            rows={2}
            placeholder="Plan description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />

          <input
            placeholder="Included features (comma-separated)"
            value={form.featuresText}
            onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />

          <div className="flex flex-wrap items-center gap-5">
            <label className="flex items-center gap-2 text-xs text-wvx-secondary">
              <input
                type="checkbox"
                checked={form.highlighted}
                onChange={(e) => setForm({ ...form, highlighted: e.target.checked })}
              />
              Highlight Recommended Plan
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as 'draft' | 'published' })}
              className="rounded-lg border border-wvx-border bg-wvx-canvas px-3 py-1.5 text-xs text-wvx-text"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl wvx-btn-primary px-5 py-2 text-xs font-semibold "
            >
              {editingId ? 'Save Plan' : 'Create Plan'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="wvx-btn-secondary px-4 py-2 text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="surface-panel rounded-2xl p-5 flex items-start justify-between gap-4"
          >
            <div>
              <div className="text-xs font-mono text-wvx-accent">
                {plan.tierType} · {plan.availabilityStatus}
              </div>
              <div className="font-display text-lg font-semibold text-wvx-text mt-1">
                {plan.name}
              </div>
              <div className="text-xs text-wvx-secondary mt-0.5">
                {plan.monthlyPrice > 0
                  ? `$${plan.monthlyPrice}/mo · $${plan.annualPrice}/mo annual`
                  : 'Custom Quote'}{' '}
                — {plan.productName}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Edit pricing plan"
                onClick={() => {
                  setEditingId(plan._id);
                  setForm({
                    name: plan.name,
                    productName: plan.productName,
                    tierType: plan.tierType,
                    monthlyPrice: plan.monthlyPrice,
                    annualPrice: plan.annualPrice,
                    currency: plan.currency,
                    billingCycleLabel: plan.billingCycleLabel,
                    description: plan.description,
                    featuresText: plan.features.join(', '),
                    availabilityStatus: plan.availabilityStatus,
                    highlighted: plan.highlighted,
                    ctaLabel: plan.ctaLabel,
                    status: plan.status,
                  });
                  setShowForm(true);
                }}
                className="wvx-btn-secondary p-2"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Delete pricing plan"
                onClick={() => handleDelete(plan._id)}
                className="wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


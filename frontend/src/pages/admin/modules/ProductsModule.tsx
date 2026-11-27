import React, { useEffect, useState } from 'react';
import { Edit2, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { AdminMediaUploadInput } from '@/components/admin/AdminMediaUploadInput';
import { api, getApiErrorMessage } from '@/lib/api';
import type { ProductCategory, ReleaseStage, SoftwareProductItem } from '@/types/cms';

const CATEGORIES: ProductCategory[] = [
  'CRM Software',
  'ERP Software',
  'School Management Software',
  'E-Commerce Software',
  'Inventory Management Software',
  'Billing & Accounting Software',
  'HR Management Software',
  'AI-Powered Software',
  'Custom Business Software',
];

const EMPTY_PRODUCT = {
  name: '',
  category: 'CRM Software' as ProductCategory,
  tagline: '',
  shortDescription: '',
  fullDescription: '',
  featuresText: '',
  modulesText: '',
  deploymentOptionsText: 'Cloud SaaS, On-Premise License',
  releaseStage: 'in_development' as ReleaseStage,
  releaseNotice:
    'In active engineering — not yet publicly launched. Request a private preview or early access.',
  startingPriceLabel: 'Early Access / Custom Quote',
  thumbnailUrl: '',
  status: 'published' as 'draft' | 'published',
};

export function ProductsModule() {
  const [products, setProducts] = useState<SoftwareProductItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);

  const load = async () => {
    const res = await api.get<{ data: SoftwareProductItem[] }>('/admin/products');
    setProducts(res.data.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      category: form.category,
      tagline: form.tagline,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription,
      features: form.featuresText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      modules: form.modulesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      deploymentOptions: form.deploymentOptionsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      releaseStage: form.releaseStage,
      releaseNotice: form.releaseNotice,
      startingPriceLabel: form.startingPriceLabel,
      thumbnailUrl: form.thumbnailUrl,
      status: form.status,
    };

    try {
      if (editingId) {
        await api.put(`/admin/products/${editingId}`, payload);
        toast.success('Software product updated');
      } else {
        await api.post('/admin/products', payload);
        toast.success('Software product created');
      }
      setShowForm(false);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const togglePublish = async (prod: SoftwareProductItem) => {
    const next = prod.status === 'published' ? 'draft' : 'published';
    await api.put(`/admin/products/${prod._id}`, { status: next });
    toast.success(`Product marked ${next}`);
    await load();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/products/${id}`);
    toast.success('Product deleted');
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-semibold text-wvx-text">
          Software Products ({products.length})
        </h2>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_PRODUCT);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as ProductCategory })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={form.releaseStage}
              onChange={(e) => setForm({ ...form, releaseStage: e.target.value as ReleaseStage })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="in_development">In Development</option>
              <option value="beta">Private Beta</option>
              <option value="waitlist">Custom Scope / Waitlist</option>
              <option value="ready">Ready / Available</option>
            </select>
          </div>

          <input
            placeholder="Tagline"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <input
            placeholder="Release / Readiness Notice"
            value={form.releaseNotice}
            onChange={(e) => setForm({ ...form, releaseNotice: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <textarea
            required
            rows={2}
            placeholder="Short summary..."
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <textarea
            required
            rows={3}
            placeholder="Full product architecture & description..."
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />

          <AdminMediaUploadInput
            label="Product Cover Image"
            value={form.thumbnailUrl}
            onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
            category="general"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              placeholder="Key Features (comma-separated)"
              value={form.featuresText}
              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Included Modules (comma-separated)"
              value={form.modulesText}
              onChange={(e) => setForm({ ...form, modulesText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Starting Price Label"
              value={form.startingPriceLabel}
              onChange={(e) => setForm({ ...form, startingPriceLabel: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl wvx-btn-primary px-5 py-2 text-xs font-semibold "
            >
              {editingId ? 'Save Product' : 'Create Product'}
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

      <div className="space-y-3">
        {products.map((prod) => (
          <div
            key={prod._id}
            className="surface-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-wvx-accent">{prod.category}</span>
                <span className="text-wvx-secondary/75">·</span>
                <span className="text-wvx-accent">{prod.releaseStage}</span>
                <span className="text-wvx-secondary/75">·</span>
                <span className={prod.status === 'published' ? 'text-emerald-700' : 'text-amber-700'}>
                  {prod.status}
                </span>
              </div>
              <div className="font-display text-lg font-semibold text-wvx-text mt-1">
                {prod.name}
              </div>
              <div className="text-xs text-wvx-secondary mt-1 line-clamp-1">{prod.shortDescription}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={prod.status === 'published' ? 'Unpublish product' : 'Publish product'}
                onClick={() => togglePublish(prod)}
                className="wvx-btn-text p-2"
              >
                {prod.status === 'published' ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="Edit product"
                onClick={() => {
                  setEditingId(prod._id);
                  setForm({
                    name: prod.name,
                    category: prod.category,
                    tagline: prod.tagline,
                    shortDescription: prod.shortDescription,
                    fullDescription: prod.fullDescription,
                    featuresText: prod.features.join(', '),
                    modulesText: prod.modules.join(', '),
                    deploymentOptionsText: prod.deploymentOptions.join(', '),
                    releaseStage: prod.releaseStage,
                    releaseNotice: prod.releaseNotice,
                    startingPriceLabel: prod.startingPriceLabel,
                    thumbnailUrl: prod.thumbnailUrl,
                    status: prod.status,
                  });
                  setShowForm(true);
                }}
                className="wvx-btn-secondary p-2"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Delete product"
                onClick={() => handleDelete(prod._id)}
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


import React, { useEffect, useState } from 'react';
import { Edit2, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage } from '@/lib/api';
import type { ServiceItem, ServiceLayoutVariant } from '@/types/cms';

const EMPTY_SERVICE = {
  title: '',
  slug: '',
  tagline: '',
  shortDescription: '',
  fullDescription: '',
  category: 'Engineering',
  layoutVariant: 'modular-matrix' as ServiceLayoutVariant,
  deliverablesText: '',
  techStackText: '',
  status: 'published' as 'draft' | 'published',
  order: 0,
};

export function ServicesModule() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_SERVICE);

  const load = async () => {
    const res = await api.get<{ data: ServiceItem[] }>('/admin/services');
    setServices(res.data.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setShowForm(true);
  };

  const startEdit = (srv: ServiceItem) => {
    setEditingId(srv._id);
    setForm({
      title: srv.title,
      slug: srv.slug,
      tagline: srv.tagline,
      shortDescription: srv.shortDescription,
      fullDescription: srv.fullDescription,
      category: srv.category,
      layoutVariant: srv.layoutVariant,
      deliverablesText: srv.deliverables.join(', '),
      techStackText: srv.techStack.join(', '),
      status: srv.status,
      order: srv.order,
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug || undefined,
      tagline: form.tagline,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription,
      category: form.category,
      layoutVariant: form.layoutVariant,
      deliverables: form.deliverablesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      techStack: form.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      status: form.status,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await api.put(`/admin/services/${editingId}`, payload);
        toast.success('Service updated');
      } else {
        await api.post('/admin/services', payload);
        toast.success('Service created');
      }
      setShowForm(false);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const togglePublish = async (srv: ServiceItem) => {
    const next = srv.status === 'published' ? 'draft' : 'published';
    await api.put(`/admin/services/${srv._id}`, { status: next });
    toast.success(`Service marked ${next}`);
    await load();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/services/${id}`);
    toast.success('Service removed');
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-semibold text-wvx-text">
          Services Management ({services.length})
        </h2>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
        >
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Service Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Category (e.g., Artificial Intelligence)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <select
              value={form.layoutVariant}
              onChange={(e) =>
                setForm({ ...form, layoutVariant: e.target.value as ServiceLayoutVariant })
              }
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="neural-grid">neural-grid</option>
              <option value="modular-matrix">modular-matrix</option>
              <option value="spatial-web">spatial-web</option>
              <option value="kinetic-mobile">kinetic-mobile</option>
              <option value="editorial-ux">editorial-ux</option>
              <option value="cloud-mesh">cloud-mesh</option>
            </select>
          </div>
          <input
            placeholder="Tagline"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <textarea
            required
            rows={2}
            placeholder="Short description..."
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <textarea
            required
            rows={4}
            placeholder="Full service architecture & capabilities description..."
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Deliverables (comma-separated)"
              value={form.deliverablesText}
              onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Tech stack (comma-separated)"
              value={form.techStackText}
              onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl wvx-btn-primary px-5 py-2 text-xs font-semibold "
            >
              {editingId ? 'Update Service' : 'Create Service'}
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
        {services.map((srv) => (
          <div
            key={srv._id}
            className="surface-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-wvx-accent">{srv.category}</span>
                <span className="text-wvx-secondary/75">·</span>
                <span
                  className={
                    srv.status === 'published' ? 'text-emerald-700' : 'text-amber-700'
                  }
                >
                  {srv.status}
                </span>
              </div>
              <div className="font-display text-lg font-semibold text-wvx-text mt-1">
                {srv.title}
              </div>
              <div className="text-xs text-wvx-secondary mt-1 line-clamp-1">{srv.shortDescription}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => togglePublish(srv)}
                title="Toggle publish status"
                className="wvx-btn-text p-2"
              >
                {srv.status === 'published' ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="Edit service"
                onClick={() => startEdit(srv)}
                className="wvx-btn-secondary p-2"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Delete service"
                onClick={() => handleDelete(srv._id)}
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


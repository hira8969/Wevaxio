import React, { useEffect, useState } from 'react';
import { Edit2, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { AdminMediaUploadInput } from '@/components/admin/AdminMediaUploadInput';
import { api, getApiErrorMessage } from '@/lib/api';
import type { ProjectItem } from '@/types/cms';

const EMPTY_PROJECT = {
  title: '',
  category: 'AI & Machine Learning',
  summary: '',
  challenge: '',
  solution: '',
  architectureNotes: '',
  caseStudyBody: '',
  thumbnailUrl: '',
  technologiesText: '',
  deliverablesText: '',
  clientLabel: 'Sample Concept',
  isSample: true,
  year: '2026',
  status: 'published' as 'draft' | 'published',
};

export function PortfolioModule() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_PROJECT);

  const load = async () => {
    const res = await api.get<{ data: ProjectItem[] }>('/admin/projects');
    setProjects(res.data.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
    setShowForm(true);
  };

  const startEdit = (p: ProjectItem) => {
    setEditingId(p._id);
    setForm({
      title: p.title,
      category: p.category,
      summary: p.summary,
      challenge: p.challenge,
      solution: p.solution,
      architectureNotes: p.architectureNotes,
      caseStudyBody: p.caseStudyBody,
      thumbnailUrl: p.thumbnailUrl,
      technologiesText: p.technologies.join(', '),
      deliverablesText: p.deliverables.join(', '),
      clientLabel: p.clientLabel,
      isSample: p.isSample,
      year: p.year,
      status: p.status,
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      category: form.category,
      summary: form.summary,
      challenge: form.challenge,
      solution: form.solution,
      architectureNotes: form.architectureNotes,
      caseStudyBody: form.caseStudyBody,
      thumbnailUrl: form.thumbnailUrl,
      technologies: form.technologiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: form.deliverablesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      clientLabel: form.clientLabel,
      isSample: form.isSample,
      year: form.year,
      status: form.status,
    };

    try {
      if (editingId) {
        await api.put(`/admin/projects/${editingId}`, payload);
        toast.success('Project updated');
      } else {
        await api.post('/admin/projects', payload);
        toast.success('Project created');
      }
      setShowForm(false);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const togglePublish = async (p: ProjectItem) => {
    const next = p.status === 'published' ? 'draft' : 'published';
    await api.put(`/admin/projects/${p._id}`, { status: next });
    toast.success(`Project marked ${next}`);
    await load();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/projects/${id}`);
    toast.success('Project deleted');
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-semibold text-wvx-text">
          Portfolio & Case Studies ({projects.length})
        </h2>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Project Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              required
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Client / Concept Label"
              value={form.clientLabel}
              onChange={(e) => setForm({ ...form, clientLabel: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <textarea
            required
            rows={2}
            placeholder="Project summary..."
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <textarea
              rows={2}
              placeholder="Challenge..."
              value={form.challenge}
              onChange={(e) => setForm({ ...form, challenge: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <textarea
              rows={2}
              placeholder="Solution..."
              value={form.solution}
              onChange={(e) => setForm({ ...form, solution: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <textarea
            rows={3}
            placeholder="Case Study Markdown Body..."
            value={form.caseStudyBody}
            onChange={(e) => setForm({ ...form, caseStudyBody: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />

          <AdminMediaUploadInput
            label="Thumbnail Cover Image"
            value={form.thumbnailUrl}
            onChange={(url) => setForm({ ...form, thumbnailUrl: url })}
            category="portfolio"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="Technologies (comma-separated)"
              value={form.technologiesText}
              onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Deliverables (comma-separated)"
              value={form.deliverablesText}
              onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <label className="flex items-center gap-2 text-xs text-wvx-secondary">
              <input
                type="checkbox"
                checked={form.isSample}
                onChange={(e) => setForm({ ...form, isSample: e.target.checked })}
              />
              Mark as Sample Concept
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as 'draft' | 'published' })
              }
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
              {editingId ? 'Save Project' : 'Create Project'}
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
        {projects.map((p) => (
          <div
            key={p._id}
            className="surface-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-wvx-accent">{p.category}</span>
                {p.isSample && <span className="text-wvx-accent">· Sample</span>}
                <span className="text-wvx-secondary/75">·</span>
                <span className={p.status === 'published' ? 'text-emerald-700' : 'text-amber-700'}>
                  {p.status}
                </span>
              </div>
              <div className="font-display text-lg font-semibold text-wvx-text mt-1">
                {p.title}
              </div>
              <div className="text-xs text-wvx-secondary mt-1 line-clamp-1">{p.summary}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={p.status === 'published' ? 'Unpublish project' : 'Publish project'}
                onClick={() => togglePublish(p)}
                className="wvx-btn-text p-2"
              >
                {p.status === 'published' ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="Edit project"
                onClick={() => startEdit(p)}
                className="wvx-btn-secondary p-2"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Delete project"
                onClick={() => handleDelete(p._id)}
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


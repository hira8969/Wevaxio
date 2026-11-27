import React, { useEffect, useState } from 'react';
import { Edit2, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { AdminMediaUploadInput } from '@/components/admin/AdminMediaUploadInput';
import { api, getApiErrorMessage } from '@/lib/api';
import type { BlogPostItem } from '@/types/cms';

const EMPTY_BLOG = {
  title: '',
  category: 'Engineering',
  excerpt: '',
  content: '',
  coverImage: '',
  tagsText: '',
  authorName: 'WEVAXIO Editorial',
  authorRole: 'Systems & Product Team',
  readTimeMinutes: 5,
  status: 'draft' as 'draft' | 'published',
  seoTitle: '',
  seoDescription: '',
};

export function BlogModule() {
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_BLOG);

  const load = async () => {
    const res = await api.get<{ data: BlogPostItem[] }>('/admin/blog');
    setPosts(res.data.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_BLOG);
    setShowForm(true);
  };

  const startEdit = (post: BlogPostItem) => {
    setEditingId(post._id);
    setForm({
      title: post.title,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      tagsText: post.tags.join(', '),
      authorName: post.authorName,
      authorRole: post.authorRole,
      readTimeMinutes: post.readTimeMinutes,
      status: post.status,
      seoTitle: post.seo?.title || '',
      seoDescription: post.seo?.description || '',
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      category: form.category,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      tags: form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      authorName: form.authorName,
      authorRole: form.authorRole,
      readTimeMinutes: Number(form.readTimeMinutes) || 5,
      status: form.status,
      seo: {
        title: form.seoTitle,
        description: form.seoDescription,
        ogImage: form.coverImage,
      },
    };

    try {
      if (editingId) {
        await api.put(`/admin/blog/${editingId}`, payload);
        toast.success('Article updated');
      } else {
        await api.post('/admin/blog', payload);
        toast.success('Article created');
      }
      setShowForm(false);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const toggleStatus = async (post: BlogPostItem) => {
    const next = post.status === 'published' ? 'draft' : 'published';
    await api.put(`/admin/blog/${post._id}`, { status: next });
    toast.success(`Article marked ${next}`);
    await load();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/blog/${id}`);
    toast.success('Article deleted');
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-semibold text-wvx-text">
          Blog & Insights ({posts.length})
        </h2>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
        >
          <Plus className="w-4 h-4" /> Write Article
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Article Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="md:col-span-2 rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <textarea
            required
            rows={2}
            placeholder="Excerpt / Lead summary..."
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />

          <textarea
            required
            rows={6}
            placeholder="Markdown article content (supports ## Headings, **bold**, `code`, lists)..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 font-mono text-xs text-wvx-text"
          />

          <AdminMediaUploadInput
            label="Cover Image"
            value={form.coverImage}
            onChange={(url) => setForm({ ...form, coverImage: url })}
            category="blog"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              placeholder="SEO Title"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="SEO Meta Description"
              value={form.seoDescription}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              placeholder="Tags (comma-separated)"
              value={form.tagsText}
              onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Author Name"
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as 'draft' | 'published' })
              }
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl wvx-btn-primary px-5 py-2 text-xs font-semibold "
            >
              {editingId ? 'Save Article' : 'Create Article'}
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
        {posts.map((post) => (
          <div
            key={post._id}
            className="surface-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-wvx-accent">{post.category}</span>
                <span className="text-wvx-secondary/75">·</span>
                <span
                  className={
                    post.status === 'published' ? 'text-emerald-700' : 'text-amber-700'
                  }
                >
                  {post.status}
                </span>
              </div>
              <div className="font-display text-lg font-semibold text-wvx-text mt-1">
                {post.title}
              </div>
              <div className="text-xs text-wvx-secondary mt-1 line-clamp-1">{post.excerpt}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={post.status === 'published' ? 'Unpublish blog post' : 'Publish blog post'}
                onClick={() => toggleStatus(post)}
                className="wvx-btn-text p-2"
              >
                {post.status === 'published' ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="Edit blog post"
                onClick={() => startEdit(post)}
                className="wvx-btn-secondary p-2"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Delete blog post"
                onClick={() => handleDelete(post._id)}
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


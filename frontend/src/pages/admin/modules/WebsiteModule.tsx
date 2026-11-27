import React, { useEffect, useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { AdminMediaUploadInput } from '@/components/admin/AdminMediaUploadInput';
import { useSite } from '@/context/SiteContext';
import { api, getApiErrorMessage, resolveMediaUrl } from '@/lib/api';
import type { MediaAssetItem, SiteSettings, TestimonialItem } from '@/types/cms';

export function WebsiteModule() {
  const { refreshSettings } = useSite();
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [media, setMedia] = useState<MediaAssetItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [saving, setSaving] = useState(false);

  const [newTestimonial, setNewTestimonial] = useState({
    quote: '',
    authorName: '',
    authorTitle: '',
    companyName: '',
    isVerifiedReal: true,
    status: 'published' as 'draft' | 'published',
  });

  const loadData = async () => {
    const [settingsRes, mediaRes, testRes] = await Promise.all([
      api.get<{ data: SiteSettings }>('/admin/settings'),
      api.get<{ data: MediaAssetItem[] }>('/admin/media'),
      api.get<{ data: TestimonialItem[] }>('/admin/testimonials'),
    ]);
    setForm(settingsRes.data.data);
    setMedia(mediaRes.data.data);
    setTestimonials(testRes.data.data);
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      await api.put('/admin/settings', {
        siteName: form.siteName,
        tagline: form.tagline,
        heroEyebrow: form.heroEyebrow,
        heroHeadline: form.heroHeadline,
        heroIntro: form.heroIntro,
        heroPrimaryCtaLabel: form.heroPrimaryCtaLabel,
        heroPrimaryCtaPath: form.heroPrimaryCtaPath,
        heroSecondaryCtaLabel: form.heroSecondaryCtaLabel,
        heroSecondaryCtaPath: form.heroSecondaryCtaPath,
        expertiseHeading: form.expertiseHeading,
        expertiseSummary: form.expertiseSummary,
        whyChooseHeading: form.whyChooseHeading,
        visionTitle: form.visionTitle,
        visionText: form.visionText,
        missionTitle: form.missionTitle,
        missionText: form.missionText,
        contactHeading: form.contactHeading,
        contactSubheading: form.contactSubheading,
        phone: form.phone,
        whatsappNumber: form.whatsappNumber,
        email: form.email,
        address: form.address,
        officeHours: form.officeHours,
        navLinks: form.navLinks,
        footerDescription: form.footerDescription,
        copyrightText: form.copyrightText,
        heroMediaUrl: form.heroMediaUrl,
        aboutMediaUrl: form.aboutMediaUrl,
      });
      await refreshSettings();
      toast.success('Website settings saved to MongoDB');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Failed to save website settings'));
    } finally {
      setSaving(false);
    }
  };

  const handleAddNav = () => {
    if (!form) return;
    setForm({
      ...form,
      navLinks: [
        ...form.navLinks,
        { label: 'New Link', path: '/', order: form.navLinks.length + 1, visible: true },
      ],
    });
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/testimonials', newTestimonial);
      setNewTestimonial({
        quote: '',
        authorName: '',
        authorTitle: '',
        companyName: '',
        isVerifiedReal: true,
        status: 'published',
      });
      toast.success('Verified testimonial added');
      await loadData();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    await api.delete(`/admin/testimonials/${id}`);
    toast.success('Testimonial deleted');
    await loadData();
  };

  const handleDeleteMedia = async (id: string) => {
    await api.delete(`/admin/media/${id}`);
    toast.success('Media asset deleted');
    await loadData();
  };

  if (!form) return <div className="h-64 rounded-2xl surface-panel animate-pulse" />;

  return (
    <div className="space-y-8">
      <form onSubmit={handleSaveSettings} className="space-y-6">
        <div className="surface-panel rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-wvx-text">
              Homepage & Hero Content
            </h2>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">Hero Headline</label>
              <input
                type="text"
                value={form.heroHeadline}
                onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">Hero Eyebrow</label>
              <input
                type="text"
                value={form.heroEyebrow}
                onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-wvx-secondary mb-1">Hero Intro Copy</label>
            <textarea
              rows={2}
              value={form.heroIntro}
              onChange={(e) => setForm({ ...form, heroIntro: e.target.value })}
              className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">
                Expertise Heading
              </label>
              <input
                type="text"
                value={form.expertiseHeading}
                onChange={(e) => setForm({ ...form, expertiseHeading: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">
                Why Choose Heading
              </label>
              <input
                type="text"
                value={form.whyChooseHeading}
                onChange={(e) => setForm({ ...form, whyChooseHeading: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">Vision Text</label>
              <textarea
                rows={2}
                value={form.visionText}
                onChange={(e) => setForm({ ...form, visionText: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">Mission Text</label>
              <textarea
                rows={2}
                value={form.missionText}
                onChange={(e) => setForm({ ...form, missionText: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
          </div>
        </div>

        {/* Navigation & Footer */}
        <div className="surface-panel rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-wvx-text">
              Navigation, Contact & Footer
            </h2>
            <button
              type="button"
              onClick={handleAddNav}
              className="inline-flex items-center gap-1.5 rounded-lg border border-wvx-border px-3 py-1.5 text-xs text-wvx-secondary hover:text-wvx-text"
            >
              <Plus className="w-3.5 h-3.5" /> Add Nav Item
            </button>
          </div>

          <div className="space-y-2">
            {form.navLinks.map((nav, idx) => (
              <div key={`${nav.path}-${idx}`} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={nav.label}
                  onChange={(e) => {
                    const next = [...form.navLinks];
                    next[idx] = { ...nav, label: e.target.value };
                    setForm({ ...form, navLinks: next });
                  }}
                  className="col-span-4 rounded-lg border border-wvx-border bg-wvx-canvas px-3 py-1.5 text-xs text-wvx-text"
                />
                <input
                  type="text"
                  value={nav.path}
                  onChange={(e) => {
                    const next = [...form.navLinks];
                    next[idx] = { ...nav, path: e.target.value };
                    setForm({ ...form, navLinks: next });
                  }}
                  className="col-span-4 rounded-lg border border-wvx-border bg-wvx-canvas px-3 py-1.5 text-xs font-mono text-wvx-text"
                />
                <label className="col-span-2 flex items-center gap-1.5 text-xs text-wvx-secondary">
                  <input
                    type="checkbox"
                    checked={nav.visible}
                    onChange={(e) => {
                      const next = [...form.navLinks];
                      next[idx] = { ...nav, visible: e.target.checked };
                      setForm({ ...form, navLinks: next });
                    }}
                  />
                  Visible
                </label>
                <button
                  type="button"
                  aria-label="Remove nav link"
                  onClick={() =>
                    setForm({
                      ...form,
                      navLinks: form.navLinks.filter((_, i) => i !== idx),
                    })
                  }
                  className="col-span-2 justify-self-end wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-wvx-border">
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">
                WhatsApp Number (digits)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">
                Footer Description
              </label>
              <textarea
                rows={2}
                value={form.footerDescription}
                onChange={(e) => setForm({ ...form, footerDescription: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-wvx-secondary mb-1">
                Copyright Text
              </label>
              <input
                type="text"
                value={form.copyrightText}
                onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
          </div>
        </div>
      </form>

      {/* Media Library */}
      <div className="surface-panel rounded-2xl p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold text-wvx-text">Images & Media Library</h2>
        <AdminMediaUploadInput
          label="Upload New Website Asset"
          value={form.heroMediaUrl}
          onChange={(url) => setForm({ ...form, heroMediaUrl: url })}
          category="website"
        />
        {media.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
            {media.map((item) => (
              <div
                key={item._id}
                className="rounded-xl border border-wvx-border bg-wvx-canvas p-2 space-y-2"
              >
                <img
                  src={resolveMediaUrl(item.url)}
                  alt={item.altText}
                  className="h-20 w-full rounded-lg object-cover"
                />
                <div className="flex items-center justify-between gap-1 text-[11px] text-wvx-secondary">
                  <span className="truncate">{item.originalName}</span>
                  <button
                    type="button"
                    aria-label="Delete media asset"
                    onClick={() => handleDeleteMedia(item._id)}
                    className="wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Verified Testimonials Manager */}
      <div className="surface-panel rounded-2xl p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold text-wvx-text">
          Verified Client Testimonials
        </h2>
        <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Client Name (Verified Partner)"
            value={newTestimonial.authorName}
            onChange={(e) => setNewTestimonial({ ...newTestimonial, authorName: e.target.value })}
            className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <input
            type="text"
            required
            placeholder="Role & Company"
            value={newTestimonial.companyName}
            onChange={(e) =>
              setNewTestimonial({
                ...newTestimonial,
                companyName: e.target.value,
                authorTitle: 'Client Partner',
              })
            }
            className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <textarea
            required
            rows={2}
            placeholder="Verified client quote..."
            value={newTestimonial.quote}
            onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
            className="md:col-span-2 rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
          />
          <div>
            <button
              type="submit"
              className="wvx-btn-primary rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Add Verified Testimonial
            </button>
          </div>
        </form>

        {testimonials.length > 0 && (
          <div className="space-y-2">
            {testimonials.map((t) => (
              <div
                key={t._id}
                className="rounded-xl border border-wvx-border bg-wvx-canvas p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-medium text-wvx-text">
                    {t.authorName} — {t.companyName}
                  </div>
                  <div className="text-xs text-wvx-secondary mt-1">{t.quote}</div>
                </div>
                <button
                  type="button"
                  aria-label="Delete testimonial"
                  onClick={() => handleDeleteTestimonial(t._id)}
                  className="wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


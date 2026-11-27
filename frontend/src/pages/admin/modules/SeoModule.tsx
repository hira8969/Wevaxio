import React, { useEffect, useState } from 'react';
import { ExternalLink, Save } from 'lucide-react';
import { toast } from 'sonner';
import { AdminMediaUploadInput } from '@/components/admin/AdminMediaUploadInput';
import { api, getApiErrorMessage } from '@/lib/api';
import type { SeoEntryItem, SiteSettings } from '@/types/cms';

export function SeoModule() {
  const [entries, setEntries] = useState<SeoEntryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [selected, setSelected] = useState<SeoEntryItem | null>(null);

  const load = async () => {
    const [seoRes, setRes] = await Promise.all([
      api.get<{ data: SeoEntryItem[] }>('/admin/seo'),
      api.get<{ data: SiteSettings }>('/admin/settings'),
    ]);
    setEntries(seoRes.data.data);
    setSettings(setRes.data.data);
    if (!selected && seoRes.data.data.length > 0) {
      setSelected(seoRes.data.data[0]);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    try {
      await api.put('/admin/seo', {
        pageKey: selected.pageKey,
        routePath: selected.routePath,
        title: selected.title,
        description: selected.description,
        keywords: selected.keywords,
        ogImage: selected.ogImage,
        noIndex: selected.noIndex,
        structuredDataType: selected.structuredDataType,
      });
      toast.success(`SEO metadata saved for /${selected.pageKey}`);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const saveRobotsAndSitemap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      await api.put('/admin/settings', { seoDefaults: settings.seoDefaults });
      toast.success('Robots & Sitemap settings saved');
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-wvx-secondary/75 mb-2">
            Route SEO Entries
          </div>
          {entries.map((entry) => (
            <button
              key={entry._id}
              type="button"
              onClick={() => setSelected(entry)}
              className={`w-full text-left rounded-xl p-3.5 border transition-colors ${
                selected?.pageKey === entry.pageKey
                  ? 'wvx-btn-primary'
                  : 'wvx-btn-secondary'
              }`}
            >
              <div className="font-mono text-xs text-wvx-accent">{entry.routePath}</div>
              <div className="text-sm font-medium mt-0.5 truncate">{entry.title}</div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8">
          {selected && (
            <form onSubmit={saveEntry} className="surface-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-wvx-text">
                  SEO Configuration: {selected.routePath}
                </h2>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
                >
                  <Save className="w-3.5 h-3.5" /> Save Page SEO
                </button>
              </div>
              <div>
                <label className="block text-xs text-wvx-secondary mb-1">Meta Title</label>
                <input
                  required
                  value={selected.title}
                  onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                  className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
                />
              </div>
              <div>
                <label className="block text-xs text-wvx-secondary mb-1">Meta Description</label>
                <textarea
                  required
                  rows={3}
                  value={selected.description}
                  onChange={(e) => setSelected({ ...selected, description: e.target.value })}
                  className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
                />
              </div>
              <AdminMediaUploadInput
                label="Open Graph Image"
                value={selected.ogImage}
                onChange={(url) => setSelected({ ...selected, ogImage: url })}
                category="seo"
              />
              <label className="flex items-center gap-2 text-xs text-wvx-secondary">
                <input
                  type="checkbox"
                  checked={selected.noIndex}
                  onChange={(e) => setSelected({ ...selected, noIndex: e.target.checked })}
                />
                Exclude from search indexing (noindex)
              </label>
            </form>
          )}
        </div>
      </div>

      {settings && (
        <form onSubmit={saveRobotsAndSitemap} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-lg font-semibold text-wvx-text">
              Sitemap & Robots.txt Configuration
            </h2>
            <div className="flex items-center gap-3 text-xs">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-wvx-accent hover:underline"
              >
                sitemap.xml <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-wvx-accent hover:underline"
              >
                robots.txt <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-wvx-secondary mb-1">Canonical Site URL</label>
              <input
                value={settings.seoDefaults.siteUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoDefaults: { ...settings.seoDefaults, siteUrl: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-xs text-wvx-secondary">
                <input
                  type="checkbox"
                  checked={settings.seoDefaults.robotsAllowAll}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      seoDefaults: {
                        ...settings.seoDefaults,
                        robotsAllowAll: e.target.checked,
                      },
                    })
                  }
                />
                Allow public crawling (`Allow: /`, always blocks `/admin`)
              </label>
            </div>
          </div>

          <textarea
            rows={2}
            placeholder="Optional custom robots.txt rules..."
            value={settings.seoDefaults.robotsCustomRules}
            onChange={(e) =>
              setSettings({
                ...settings,
                seoDefaults: { ...settings.seoDefaults, robotsCustomRules: e.target.value },
              })
            }
            className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 font-mono text-xs text-wvx-text"
          />

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-2 text-xs font-semibold "
          >
            <Save className="w-3.5 h-3.5" /> Save Crawler Settings
          </button>
        </form>
      )}
    </div>
  );
}


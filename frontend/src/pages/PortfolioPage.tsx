import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { SeoHead } from '@/components/common/SeoHead';
import { resolveProjectVisualUrl } from '@/constants/portfolioVisuals';
import { api } from '@/lib/api';
import type { ProjectItem } from '@/types/cms';

export function PortfolioPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .get<{ data: ProjectItem[] }>('/projects')
      .then((res) => setProjects(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [projects, category, search]);

  return (
    <>
      <SeoHead pageKey="portfolio" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            Portfolio & Architectural Concepts
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Our Work & Blueprints
          </h1>
          <p className="max-w-3xl text-base md:text-lg text-wvx-secondary leading-relaxed">
            Explore WEVAXIO case studies across AI platforms, custom MERN systems, spatial websites,
            mobile apps, and cloud engineering. Illustrative concepts are explicitly tagged as
            sample architectural work until verified client launches are published.
          </p>

          <div className="pt-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors ${
                    category === cat
                      ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                      : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-wvx-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects or tech..."
                className="w-full rounded-xl border border-wvx-border bg-wvx-surface pl-10 pr-4 py-2 text-sm text-wvx-text placeholder:text-wvx-muted focus:border-wvx-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-80 rounded-2xl surface-panel animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="surface-panel rounded-2xl p-12 text-center text-wvx-muted">
              No matching portfolio entries found.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((proj) => (
                <Link
                  key={proj._id}
                  to={`/projects/${proj.slug}`}
                  className="group surface-panel rounded-2xl overflow-hidden flex flex-col hover:border-wvx-accent transition-colors"
                >
                  <div
                    data-shared-id={`project-${proj.slug}`}
                    data-shared-title={proj.title}
                  >
                    <ArtworkVisual
                      imageUrl={resolveProjectVisualUrl(proj.slug, proj.thumbnailUrl)}
                      overlay={false}
                      title={proj.title}
                      category={proj.category}
                      seedKey={proj.slug}
                      className="h-52 w-full"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs text-wvx-accent">{proj.year}</span>
                        {proj.isSample && (
                          <span className="rounded-md border sample-chip px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ">
                            Sample Concept
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-xl font-semibold text-wvx-text group-hover:text-wvx-accent transition-colors">
                        {proj.title}
                      </h2>
                      <p className="mt-2 text-sm text-wvx-muted leading-relaxed">{proj.summary}</p>
                    </div>
                    <div className="pt-4 border-t border-wvx-border flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.technologies.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded bg-wvx-surface border border-wvx-border px-2 py-0.5 font-mono text-[11px] text-wvx-secondary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <ArrowRight className="w-4 h-4 text-wvx-accent shrink-0" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}


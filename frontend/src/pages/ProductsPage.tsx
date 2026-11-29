import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Search } from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { SeoHead } from '@/components/common/SeoHead';
import { resolveProductVisualUrl } from '@/constants/productVisuals';
import { api } from '@/lib/api';
import type { ReleaseStage, SoftwareProductItem } from '@/types/cms';

const STAGE_LABEL: Record<ReleaseStage, { label: string; style: string }> = {
  in_development: {
    label: 'In Development · Early Access',
    style: 'product-card-badge-development',
  },
  beta: {
    label: 'Private Beta Preview',
    style: 'product-card-badge-beta',
  },
  waitlist: {
    label: 'Custom Scope / Waitlist',
    style: 'product-card-badge-waitlist',
  },
  ready: {
    label: 'Available Now',
    style: 'product-card-badge-ready',
  },
};

export function ProductsPage() {
  const [products, setProducts] = useState<SoftwareProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .get<{ data: SoftwareProductItem[] }>('/products')
      .then((res) => setProducts(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [products, category, search]);

  return (
    <>
      <SeoHead pageKey="products" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            WEVAXIO Software Suite
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Software Products & Platforms
          </h1>
          <p className="max-w-3xl text-base md:text-lg text-wvx-secondary leading-relaxed">
            Purpose-built business software products engineered for CRM, ERP, education, commerce,
            inventory, billing, HR, AI automation, and bespoke enterprise workflows.
          </p>

          <div className="surface-panel rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs md:text-sm text-wvx-secondary max-w-4xl">
            <div className="flex items-start gap-3">
              <Info className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
              <span>
                <strong>Transparent Release Policy:</strong> Products currently in development or
                private beta are clearly labelled below. Try interactive concept sandboxes or
                request early access.
              </span>
            </div>
            <div className="shrink-0 flex flex-wrap gap-2">
              <Link
                to="/prototypes?tab=website"
                className="rounded-lg border border-wvx-border bg-wvx-surface px-3.5 py-2 text-xs font-semibold text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text"
              >
                Website Prototype
              </Link>
              <Link
                to="/prototypes?tab=mobile"
                className="rounded-lg border border-wvx-border bg-wvx-surface px-3.5 py-2 text-xs font-semibold text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text"
              >
                Mobile App Prototypes
              </Link>
              <Link
                to="/prototypes"
                className="rounded-lg border border-wvx-accent bg-wvx-elevated px-3.5 py-2 text-xs font-semibold text-wvx-accent hover:border-wvx-accent"
              >
                Open Prototype Lab →
              </Link>
            </div>
          </div>

          <div className="pt-2 flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium border transition-colors ${
                    category === cat
                      ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                      : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80 lg:w-96 shrink-0">
              <Search className="w-4 h-4 text-wvx-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search software products..."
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
              No software products matched your selection.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((prod) => {
                const badge = STAGE_LABEL[prod.releaseStage] || STAGE_LABEL.in_development;
                const isErp = prod.category === 'ERP Software';
                const isCampus = prod.category === 'School Management Software';
                const hasDashboardPreview = isErp || isCampus;
                const imageAspect = isErp
                  ? 'aspect-[4/3]'
                  : isCampus
                    ? 'aspect-video'
                    : 'h-44';
                return (
                  <div
                    key={prod._id}
                    data-shared-container="true"
                    className="group relative cursor-pointer product-card surface-panel rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div
                        data-shared-id={`product-${prod.slug}`}
                        data-shared-title={prod.name}
                      >
                        <ArtworkVisual
                          imageUrl={resolveProductVisualUrl(prod.category, prod.thumbnailUrl)}
                          imageFit={hasDashboardPreview ? 'contain' : 'cover'}
                          overlay={false}
                          title={prod.name}
                          category={prod.category}
                          seedKey={prod.slug}
                          variant={hasDashboardPreview ? 'default' : 'product'}
                          className={`${imageAspect} w-full`}
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <span
                          className={`inline-block rounded-md px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${badge.style}`}
                        >
                          {badge.label}
                        </span>
                        <h2 className="product-card-title font-display text-2xl font-semibold">
                          {prod.name}
                        </h2>
                        <p className="product-card-description text-sm leading-relaxed">
                          {prod.shortDescription}
                        </p>
                        <ul className="pt-2 space-y-1.5">
                          {prod.features.slice(0, 3).map((feat) => (
                            <li
                              key={feat}
                              className="product-card-feature flex items-start gap-2 text-xs"
                            >
                              <CheckCircle2 className="product-card-feature-icon w-3.5 h-3.5 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="product-card-footer px-6 pb-6 pt-4 border-t flex items-center justify-between gap-3">
                      <Link
                        to={`/products/${prod.slug}`}
                        className="product-card-details inline-flex items-center gap-1.5 text-xs font-semibold after:absolute after:inset-0 after:z-0"
                      >
                        Product Details <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/request-demo?product=${encodeURIComponent(prod.name)}`}
                        className="relative z-10 product-card-demo rounded-lg px-3.5 py-2 text-xs font-medium"
                      >
                        Request Demo
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}


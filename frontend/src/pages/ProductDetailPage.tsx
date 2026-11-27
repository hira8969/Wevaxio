import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Info, Layers, Server } from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { SeoHead } from '@/components/common/SeoHead';
import { ProductPrototypeLab } from '@/components/products/ProductPrototypeLab';
import { resolveProductVisualUrl } from '@/constants/productVisuals';
import { api } from '@/lib/api';
import type { SoftwareProductItem } from '@/types/cms';

export function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<SoftwareProductItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api
      .get<{ data: SoftwareProductItem }>(`/products/${slug}`)
      .then((res) => setProduct(res.data.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container-wvx pt-36 pb-24">
        <div className="h-72 rounded-2xl surface-panel animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-wvx pt-36 pb-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-wvx-text">Product Not Found</h1>
        <Link to="/products" className="inline-flex items-center gap-2 text-wvx-accent">
          <ArrowLeft className="w-4 h-4" /> Back to Software Products
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={product.seo?.title || `${product.name} — ${product.category} | WEVAXIO`}
        description={product.seo?.description || product.shortDescription}
        ogImage={product.seo?.ogImage || product.thumbnailUrl}
      />

      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-mono text-wvx-muted hover:text-wvx-accent"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Software Products
            </Link>
            <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
              {product.category}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-wvx-text">
              {product.name}
            </h1>
            {product.tagline && (
              <p className="text-lg font-medium text-wvx-accent">{product.tagline}</p>
            )}
            <p className="text-base text-wvx-secondary leading-relaxed max-w-2xl">
              {product.fullDescription}
            </p>

            {product.releaseNotice && (
              <div className="rounded-xl sample-chip p-4 flex items-start gap-3 text-xs md:text-sm">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{product.releaseNotice}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={`/request-demo?product=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold  hover:brightness-110 transition-all"
              >
                Request Product Demo <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="wvx-btn-secondary inline-flex items-center rounded-xl px-5 py-3 text-sm"
              >
                View Pricing & Licensing
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-5"
            data-shared-id={`product-${product.slug}`}
            data-shared-title={product.name}
          >
            <ArtworkVisual
              imageUrl={resolveProductVisualUrl(product.category, product.thumbnailUrl)}
              imageFit={
                product.category === 'ERP Software' ||
                product.category === 'School Management Software'
                  ? 'contain'
                  : 'cover'
              }
              overlay={false}
              title={product.name}
              category={product.category}
              seedKey={product.slug}
              className={`${
                product.category === 'School Management Software'
                  ? 'aspect-video'
                  : 'h-72 md:h-96'
              } w-full rounded-2xl border border-wvx-border`}
            />
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-wvx-border">
        <div className="container-wvx space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-widest text-wvx-accent">
              Interactive Module Sandbox
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-wvx-text">
              Try the {product.name} Interface Prototype
            </h2>
          </div>
          <ProductPrototypeLab category={product.category} productName={product.name} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="surface-panel rounded-2xl p-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-wvx-text">
                Platform Capabilities & Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feat) => (
                  <div
                    key={feat}
                    className="rounded-xl border border-wvx-border bg-wvx-surface p-4 flex items-start gap-2.5 text-sm text-wvx-secondary"
                  >
                    <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {product.modules.length > 0 && (
              <div className="surface-panel rounded-2xl p-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                  <Layers className="w-4 h-4" /> Included Software Modules
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2 text-sm font-medium text-wvx-text"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="surface-panel rounded-2xl p-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                <Server className="w-4 h-4" /> Deployment & Licensing Options
              </div>
              <div className="space-y-2">
                {product.deploymentOptions.map((dep) => (
                  <div
                    key={dep}
                    className="rounded-xl border border-wvx-border bg-wvx-surface px-4 py-3 text-sm text-wvx-text"
                  >
                    {dep}
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-wvx-border">
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-2">
                  Commercial Model
                </div>
                <div className="text-sm font-semibold text-wvx-text">
                  {product.startingPriceLabel}
                </div>
              </div>

              <div className="pt-3 border-t border-wvx-border">
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-2">
                  Architecture Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-wvx-surface border border-wvx-border px-2.5 py-1 font-mono text-xs text-wvx-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}


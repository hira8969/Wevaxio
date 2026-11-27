import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { resolveProductVisualUrl } from '@/constants/productVisuals';
import type { SoftwareProductItem } from '@/types/cms';

interface ProductShowcaseCarouselProps {
  products: SoftwareProductItem[];
}

const AUTO_ADVANCE_MS = 4800;

/**
 * Studio-crafted auto-playing product showcase carousel with real interface visuals,
 * play/pause controls, tabular slide index, and quick-jump product pills.
 */
export function ProductShowcaseCarousel({ products }: ProductShowcaseCarouselProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  const count = products.length;

  useEffect(() => {
    if (count <= 1 || !isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [count, isPlaying, prefersReducedMotion]);

  if (count === 0) return null;

  const current = products[activeIndex % count];
  const visualUrl = resolveProductVisualUrl(current.category, current.thumbnailUrl);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const formattedIndex = String((activeIndex % count) + 1).padStart(2, '0');
  const formattedTotal = String(count).padStart(2, '0');

  return (
    <div className="surface-panel rounded-2xl border border-wvx-border overflow-hidden">
      {/* Top Studio Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wvx-border bg-wvx-canvas-alt px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tabular-nums text-wvx-accent">
            {formattedIndex} / {formattedTotal}
          </span>
          <span className="h-3.5 w-px bg-wvx-border" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-wvx-muted">
            {isPlaying ? 'Auto-Advancing Showcase' : 'Paused'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            aria-label={isPlaying ? 'Pause showcase' : 'Play showcase'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1.5 text-xs font-medium text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous product"
            className="rounded-lg border border-wvx-border bg-wvx-surface p-1.5 text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next product"
            className="rounded-lg border border-wvx-border bg-wvx-surface p-1.5 text-wvx-secondary hover:border-wvx-accent hover:text-wvx-text transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Showcase Slide */}
      <div className="p-5 md:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current._id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
          >
            {/* Visual Frame */}
            <div className="lg:col-span-7">
              <Link
                to={`/products/${current.slug}`}
                className="group block overflow-hidden rounded-xl border border-wvx-border bg-wvx-surface"
              >
                {visualUrl ? (
                  <img
                    src={visualUrl}
                    alt={`${current.name} interface preview`}
                    className="h-60 sm:h-72 md:h-80 w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="h-60 sm:h-72 md:h-80 w-full flex items-center justify-center text-sm text-wvx-muted">
                    {current.name}
                  </div>
                )}
              </Link>
            </div>

            {/* Product Details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-wvx-accent">{current.category}</span>
                <span className="rounded px-2 py-0.5 font-mono text-[10px] uppercase sample-chip">
                  {current.releaseStage === 'beta'
                    ? 'Private Beta'
                    : current.releaseStage === 'waitlist'
                      ? 'Custom Scope'
                      : 'In Development'}
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-wvx-text">
                {current.name}
              </h3>

              <p className="text-sm text-wvx-secondary leading-relaxed">
                {current.shortDescription}
              </p>

              <ul className="space-y-2 pt-1">
                {current.features.slice(0, 3).map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-wvx-muted">
                    <CheckCircle2 className="w-3.5 h-3.5 text-wvx-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link
                  to={`/products/${current.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2.5 text-xs font-semibold hover:brightness-110 transition-all"
                >
                  Inspect Module <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={`/request-demo?product=${encodeURIComponent(current.name)}`}
                  className="wvx-btn-secondary rounded-xl px-4 py-2.5 text-xs font-medium"
                >
                  Request Demo
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Line + Quick-Jump Product Pills */}
      <div className="border-t border-wvx-border bg-wvx-canvas-alt px-5 py-3.5 space-y-3">
        <div className="h-0.5 w-full rounded-full bg-wvx-border overflow-hidden">
          <motion.div
            key={`${activeIndex}-${isPlaying}`}
            initial={{ width: '0%' }}
            animate={{ width: isPlaying && !prefersReducedMotion ? '100%' : `${((activeIndex + 1) / count) * 100}%` }}
            transition={{
              duration: isPlaying && !prefersReducedMotion ? AUTO_ADVANCE_MS / 1000 : 0.35,
              ease: 'linear',
            }}
            className="h-full bg-wvx-accent"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {products.map((prod, idx) => (
            <button
              key={prod._id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                idx === activeIndex
                  ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                  : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
              }`}
            >
              {prod.name.replace('WEVAXIO ', '')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


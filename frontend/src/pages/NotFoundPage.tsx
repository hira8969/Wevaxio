import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 — Route Not Found | WEVAXIO"
        description="The requested interface route could not be located."
        noIndex
      />
      <section className="min-h-[82vh] flex items-center justify-center py-24 hairline-grid">
        <div className="container-wvx max-w-2xl text-center space-y-6">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-wvx-accent bg-wvx-surface text-wvx-accent">
            <Compass className="w-7 h-7" />
          </div>
          <div className="font-mono text-sm uppercase tracking-[0.28em] text-wvx-accent">
            Error 404 · Unmapped Coordinate
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-wvx-text">
            Interface Not Found
          </h1>
          <p className="text-base text-wvx-muted max-w-md mx-auto leading-relaxed">
            The route you navigated to has moved, been archived, or does not exist on the WEVAXIO
            platform.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-5 py-3 text-sm font-semibold "
            >
              <ArrowLeft className="w-4 h-4" /> Return to Home
            </Link>
            <Link
              to="/services"
              className="wvx-btn-secondary rounded-xl px-5 py-3 text-sm"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


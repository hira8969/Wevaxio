import React from 'react';
import type { ServiceLayoutVariant } from '@/types/cms';

interface ServiceVariantVisualProps {
  variant: ServiceLayoutVariant;
}

export function ServiceVariantVisual({
  variant,
}: ServiceVariantVisualProps) {
  const accentColor = '#E85D04';
  switch (variant) {
    case 'neural-grid':
      return (
        <div className="surface-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent mb-4">
            Inference & Retrieval Topology
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs font-mono">
            <div className="rounded-xl border border-wvx-border bg-wvx-input p-3">
              <div className="text-wvx-subtle">01 INGEST</div>
              <div className="mt-1 text-wvx-text">Chunk + Embed</div>
            </div>
            <div className="rounded-xl sample-chip p-3">
              <div>02 ROUTE</div>
              <div className="mt-1 text-wvx-text">Vector + Guardrail</div>
            </div>
            <div className="rounded-xl border border-wvx-accent/40 bg-wvx-elevated p-3">
              <div className="text-wvx-accent">03 VERIFY</div>
              <div className="mt-1 text-wvx-text">Cited Output</div>
            </div>
          </div>
          <svg viewBox="0 0 420 90" className="w-full h-24 mt-4" aria-hidden="true">
            <path d="M20 45 Q 110 10 210 45 T 400 45" fill="none" stroke="#FF914D" strokeOpacity="0.55" strokeWidth="1.5" />
            <path d="M20 45 Q 110 80 210 45 T 400 45" fill="none" stroke="#E85D04" strokeOpacity="0.42" strokeWidth="1.5" />
            {[20, 115, 210, 305, 400].map((cx) => (
              <circle key={cx} cx={cx} cy="45" r="5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2" />
            ))}
          </svg>
        </div>
      );

    case 'spatial-web':
      return (
        <div className="surface-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent mb-4">
            Spatial WebGL Layer Stack
          </div>
          <div className="space-y-2.5 font-mono text-xs">
            {[
              { layer: 'L3 · Motion Layer', detail: 'GSAP ScrollTrigger + Lenis Inertia', color: 'border-wvx-accent/45' },
              { layer: 'L2 · WebGL Viewport', detail: 'React Three Fiber + Adaptive DPR', color: 'border-wvx-accent/45' },
              { layer: 'L1 · Semantic DOM', detail: 'TypeScript + Accessible Landmarks', color: 'border-wvx-border-strong' },
            ].map((row) => (
              <div key={row.layer} className={`rounded-xl border ${row.color} bg-wvx-input px-4 py-3 flex items-center justify-between`}>
                <span className="text-wvx-text">{row.layer}</span>
                <span className="text-wvx-muted">{row.detail}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'kinetic-mobile':
      return (
        <div className="surface-panel rounded-2xl p-6 flex items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent">
              Cross-Platform Runtime
            </div>
            <div className="text-sm text-wvx-secondary leading-relaxed">
              Shared TypeScript domain contracts across iOS & Android with optimistic local queue sync.
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="rounded-md bg-wvx-elevated border border-wvx-border px-2.5 py-1 text-wvx-accent">iOS Native Feel</span>
              <span className="rounded-md bg-wvx-elevated border border-wvx-border px-2.5 py-1 text-wvx-accent">Android 60fps</span>
            </div>
          </div>
          <div className="hidden sm:flex h-36 w-20 shrink-0 rounded-2xl border border-wvx-border-strong bg-wvx-input p-2 flex-col justify-between">
            <div className="mx-auto h-1 w-7 rounded-full bg-wvx-subtle/40" />
            <div className="space-y-1.5">
              <div className="h-6 rounded-lg bg-wvx-chip-bg border border-wvx-accent/35" />
              <div className="h-3 rounded bg-wvx-border" />
              <div className="h-3 w-2/3 rounded bg-wvx-border" />
            </div>
            <div className="mx-auto h-1 w-8 rounded-full bg-wvx-subtle/40" />
          </div>
        </div>
      );

    case 'editorial-ux':
      return (
        <div className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent">
            Tokenized Interface Geometry
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['#191919', '#E85D04', '#FF6A00', '#FF7518', '#FF914D', '#FFB77A', '#FFF0E3'].map((hex) => (
              <div key={hex} className="rounded-xl border border-wvx-border p-2 bg-wvx-input">
                <div className="h-8 rounded-lg border border-wvx-border" style={{ backgroundColor: hex }} />
                <div className="mt-1.5 font-mono text-[10px] text-wvx-muted">{hex}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'cloud-mesh':
      return (
        <div className="surface-panel rounded-2xl p-6 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent">
            Cloud Delivery & Observability Mesh
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="rounded-xl border border-wvx-border bg-wvx-input p-3">
              <div className="text-wvx-muted">EDGE / CDN</div>
              <div className="mt-1 text-wvx-text">TLS + Caching</div>
            </div>
            <div className="rounded-xl border border-wvx-border bg-wvx-input p-3">
              <div className="text-wvx-muted">API CONTAINERS</div>
              <div className="mt-1 text-wvx-text">Stateless Express</div>
            </div>
            <div className="rounded-xl border border-wvx-border bg-wvx-input p-3">
              <div className="text-wvx-muted">DATA TIER</div>
              <div className="mt-1 text-wvx-text">MongoDB Replica Set</div>
            </div>
            <div className="rounded-xl border border-wvx-border bg-wvx-input p-3">
              <div className="text-wvx-muted">AUTOMATION</div>
              <div className="mt-1 text-wvx-text">CI/CD Gates</div>
            </div>
          </div>
        </div>
      );

    case 'modular-matrix':
    default:
      return (
        <div className="surface-panel rounded-2xl p-6 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-wvx-accent">
            Layered MERN System Boundary
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
            {['Routes', 'Controllers', 'Services', 'MongoDB ODM'].map((step, i) => (
              <div key={step} className="rounded-xl border border-wvx-border bg-wvx-input p-3">
                <div className="text-wvx-accent">0{i + 1}</div>
                <div className="mt-1 text-wvx-text">{step}</div>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

import React from 'react';

const ENGINEERING_STACK = [
  { name: 'React 19', role: 'UI Architecture' },
  { name: 'TypeScript', role: 'Type Safety' },
  { name: 'Node.js', role: 'Runtime Core' },
  { name: 'MongoDB', role: 'Document Store' },
  { name: 'Three.js / WebGL', role: 'Spatial 3D' },
  { name: 'GSAP', role: 'Motion Engine' },
  { name: 'Tailwind CSS', role: 'Design Tokens' },
  { name: 'Python & RAG', role: 'AI Pipelines' },
  { name: 'Docker', role: 'Containers' },
  { name: 'AWS & Cloud Run', role: 'Cloud Infra' },
  { name: 'Redis', role: 'Edge Caching' },
  { name: 'REST & SSE', role: 'Streaming APIs' },
];

/**
 * Continuous studio-grade engineering stack marquee with edge fade and hover pause.
 */
export function TechStackMarquee() {
  const items = [...ENGINEERING_STACK, ...ENGINEERING_STACK];

  return (
    <section className="border-t border-wvx-border bg-wvx-canvas-alt py-6 overflow-hidden">
      <div className="container-wvx mb-3 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-wvx-muted">
          Core Engineering Stack
        </span>
        <span className="font-mono text-[11px] text-wvx-subtle hidden sm:inline">
          Production-hardened across cloud, SaaS &amp; AI systems
        </span>
      </div>

      <div className="wvx-marquee-mask overflow-hidden">
        <div className="wvx-marquee-track gap-3 px-4">
          {items.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="inline-flex items-center gap-3 rounded-xl border border-wvx-border bg-wvx-surface px-4 py-2.5 shrink-0"
            >
              <span className="h-2 w-2 rounded-full bg-wvx-accent" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-wvx-text whitespace-nowrap">
                {tech.name}
              </span>
              <span className="text-[11px] font-mono text-wvx-muted whitespace-nowrap">
                {tech.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


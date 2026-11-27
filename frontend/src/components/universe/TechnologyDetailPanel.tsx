import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, GitBranch, Info, Layers, X } from 'lucide-react';
import { TechLogoMark } from '@/components/universe/TechLogoMark';
import { ALL_TECH_ITEMS, TECH_CATEGORIES, type TechItem } from '@/data/technologyUniverse';

interface TechnologyDetailPanelProps {
  tech: TechItem;
  onClose: () => void;
  onSelectTech: (item: TechItem) => void;
}

export function TechnologyDetailPanel({
  tech,
  onClose,
  onSelectTech,
}: TechnologyDetailPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const category = TECH_CATEGORIES.find((c) => c.id === tech.categoryId);
  const accent = category?.accentHex || '#38BDF8';

  const resolvedConnections = tech.connections
    .map((name) =>
      ALL_TECH_ITEMS.find((t) => t.name.toLowerCase() === name.toLowerCase())
    )
    .filter((item): item is TechItem => Boolean(item));

  return (
    <motion.div
      key={tech.id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-white/15 bg-[#070A14]/95 text-slate-100 p-6 md:p-7 shadow-2xl space-y-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <TechLogoMark
            name={tech.name}
            brand={tech.brand}
            monogram={tech.monogram}
            accentHex={accent}
            size="lg"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
              <span style={{ color: accent }}>
                {tech.categoryCode} · {tech.categoryTitle}
              </span>
              <span className="rounded px-2 py-0.5 border border-white/12 bg-white/[0.04] text-slate-300 text-[10px]">
                {tech.brand ? 'Official Brand Mark' : 'Architecture Glyph'}
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-white mt-1">
              {tech.name}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close technology details"
          className="h-9 w-9 rounded-lg border border-white/15 bg-white/[0.04] grid place-items-center text-slate-400 hover:text-white hover:border-sky-400 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2 border-t border-white/10">
        <div className="md:col-span-7 space-y-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-sky-400" /> Overview
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{tech.shortDescription}</p>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
              Primary Engineering Purpose
            </div>
            <p className="text-sm text-sky-300 font-medium">{tech.mainPurpose}</p>
          </div>
        </div>

        <div className="md:col-span-5 space-y-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-violet-400" /> Ecosystem Connections
            </div>
            <div className="flex flex-wrap gap-2">
              {resolvedConnections.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectTech(rel)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-200 hover:border-sky-400 hover:text-white transition-colors"
                >
                  <span className="font-mono text-[10px] text-sky-400">{rel.categoryCode}</span>
                  <span>{rel.name}</span>
                </button>
              ))}
            </div>
          </div>

          <a
            href={tech.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
          >
            Official Documentation <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-start gap-2 text-[11px] text-slate-400">
        <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
        <span>
          Industry reference profile. Trademarks and brand marks belong to their respective
          owners and are shown for educational ecosystem exploration without implied affiliation.
        </span>
      </div>
    </motion.div>
  );
}

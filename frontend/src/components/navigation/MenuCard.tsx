import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { MegaMenuLinkItem } from '@/data/megaNavigation';

interface MenuCardProps {
  item: MegaMenuLinkItem;
  onNavigate?: () => void;
  compact?: boolean;
}

/**
 * Reusable interactive menu card inside mega navigation dropdowns.
 */
export function MenuCard({ item, onNavigate, compact = false }: MenuCardProps) {
  const Icon = item.icon;

  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className={`group flex items-start gap-3.5 rounded-xl border border-transparent transition-all duration-150 hover:border-slate-200/90 hover:bg-white hover:shadow-sm ${
        compact ? 'p-2.5' : 'p-3.5'
      }`}
    >
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-[#2563EB] transition-transform duration-150 group-hover:scale-105 group-hover:border-[#2563EB]/40">
        <Icon className="h-4 w-4 stroke-[1.75]" />
      </div>

      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-center gap-2">
          <span className="font-display text-[13.5px] font-semibold text-[#0B0D17] group-hover:text-[#2563EB] transition-colors">
            {item.title}
          </span>
          {item.comingSoon && (
            <span className="rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#6D28D9]">
              Coming Soon
            </span>
          )}
          <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#2563EB]" />
        </div>
        <p className="text-xs leading-relaxed text-slate-600">{item.description}</p>
      </div>
    </Link>
  );
}


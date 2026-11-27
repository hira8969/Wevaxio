import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MegaMenu } from '@/components/navigation/MegaMenu';
import { MenuCard } from '@/components/navigation/MenuCard';
import { INDUSTRIES_MEGA_MENU } from '@/data/megaNavigation';

interface IndustriesMegaMenuProps {
  onClose: () => void;
}

export function IndustriesMegaMenu({ onClose }: IndustriesMegaMenuProps) {
  const { sidebar, items } = INDUSTRIES_MEGA_MENU;

  return (
    <MegaMenu id="mega-menu-industries" label="Industries" widthClass="w-[min(94vw,60rem)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <aside className="lg:col-span-4 bg-[#0B0D17] text-[#F8FAFC] p-7 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-slate-800/80">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C084FC]">
              {sidebar.eyebrow}
            </div>
            <h3 className="font-display text-2xl font-semibold leading-tight text-white">
              {sidebar.heading}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">{sidebar.description}</p>
          </div>

          <Link
            to={sidebar.ctaTo}
            onClick={onClose}
            className="inline-flex items-center justify-between rounded-xl border border-white/20 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-white hover:border-[#38BDF8] hover:bg-white/[0.1] transition-colors"
          >
            <span>{sidebar.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
          </Link>
        </aside>

        <div className="lg:col-span-8 p-6">
          <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
              Sectors We Engineer For
            </span>
            <Link
              to="/industries"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              View all sectors <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} onNavigate={onClose} compact />
            ))}
          </div>
        </div>
      </div>
    </MegaMenu>
  );
}


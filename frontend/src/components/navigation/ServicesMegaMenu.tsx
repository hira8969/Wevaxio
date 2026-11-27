import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MegaMenu } from '@/components/navigation/MegaMenu';
import { MenuCard } from '@/components/navigation/MenuCard';
import { SERVICES_MEGA_MENU } from '@/data/megaNavigation';

interface ServicesMegaMenuProps {
  onClose: () => void;
}

export function ServicesMegaMenu({ onClose }: ServicesMegaMenuProps) {
  const { items, sidebar } = SERVICES_MEGA_MENU;

  return (
    <MegaMenu id="mega-menu-services" label="Services" widthClass="w-[min(94vw,60rem)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-6">
          <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
              Engineering &amp; Technology Services
            </span>
            <Link
              to="/services"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              All services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} onNavigate={onClose} compact />
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 bg-[#0B0D17] text-[#F8FAFC] p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-800/80">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
              {sidebar.eyebrow}
            </div>
            <h3 className="font-display text-xl font-semibold leading-snug text-white">
              {sidebar.heading}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">{sidebar.description}</p>
          </div>

          <Link
            to={sidebar.ctaTo}
            onClick={onClose}
            className="inline-flex items-center justify-between rounded-xl bg-gradient-future px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-blue-950/40 hover:brightness-110 transition-all"
          >
            <span>{sidebar.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>
    </MegaMenu>
  );
}


import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MegaMenu } from '@/components/navigation/MegaMenu';
import { MenuCard } from '@/components/navigation/MenuCard';
import { SOLUTIONS_MEGA_MENU } from '@/data/megaNavigation';

interface SolutionsMegaMenuProps {
  onClose: () => void;
}

export function SolutionsMegaMenu({ onClose }: SolutionsMegaMenuProps) {
  return (
    <MegaMenu id="mega-menu-solutions" label="Solutions" widthClass="w-[min(94vw,60rem)]">
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            Business &amp; Enterprise Solutions
          </span>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              to="/pricing"
              onClick={onClose}
              className="text-slate-600 hover:text-[#2563EB] transition-colors"
            >
              Plans &amp; Licensing
            </Link>
            <Link
              to="/solutions"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-[#2563EB] hover:underline"
            >
              All solutions <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SOLUTIONS_MEGA_MENU.items.map((item) => (
            <MenuCard key={item.id} item={item} onNavigate={onClose} />
          ))}
        </div>
      </div>
    </MegaMenu>
  );
}


import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MegaMenu } from '@/components/navigation/MegaMenu';
import { MenuCard } from '@/components/navigation/MenuCard';
import { PRODUCTS_MEGA_MENU } from '@/data/megaNavigation';

interface ProductsMegaMenuProps {
  onClose: () => void;
}

export function ProductsMegaMenu({ onClose }: ProductsMegaMenuProps) {
  return (
    <MegaMenu id="mega-menu-products" label="Products" widthClass="w-[min(94vw,62rem)]">
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            WEVAXIO Software Product Suites
          </span>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              to="/prototypes"
              onClick={onClose}
              className="text-slate-600 hover:text-[#2563EB] transition-colors"
            >
              Interactive Prototypes
            </Link>
            <Link
              to="/products"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-[#2563EB] hover:underline"
            >
              Explore all products <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {PRODUCTS_MEGA_MENU.items.map((item) => (
            <MenuCard key={item.id} item={item} onNavigate={onClose} />
          ))}
        </div>
      </div>
    </MegaMenu>
  );
}


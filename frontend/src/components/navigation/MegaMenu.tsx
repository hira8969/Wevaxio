import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MegaMenuProps {
  id: string;
  label: string;
  widthClass?: string;
  children: React.ReactNode;
}

/**
 * Shared accessible mega menu shell with warm off-white surface, fine border,
 * and reduced-motion-safe entrance/exit transitions.
 */
export function MegaMenu({
  id,
  label,
  widthClass = 'w-[min(92vw,56rem)]',
  children,
}: MegaMenuProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      id={id}
      role="region"
      aria-label={`${label} submenu`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.99 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.99 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-2xl border border-slate-200/90 bg-[#FAF9F6] text-[#0B0D17] shadow-[0_24px_60px_-15px_rgba(5,5,8,0.35)] ${widthClass}`}
    >
      {children}
    </motion.div>
  );
}


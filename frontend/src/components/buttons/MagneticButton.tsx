import React from 'react';
import { motion } from 'framer-motion';
import { useMagneticHover } from '@/hooks/useMagneticHover';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strengthPx?: number;
}

/**
 * Lightweight micro-interaction wrapper adding cursor-responsive magnetic pull
 * and tactile press feedback without triggering full-page transitions.
 */
export function MagneticButton({
  children,
  className = '',
  strengthPx = 5,
}: MagneticButtonProps) {
  const { offset, onMouseMove, onMouseLeave, prefersReducedMotion } =
    useMagneticHover(strengthPx);

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={prefersReducedMotion ? undefined : { x: offset.x, y: offset.y }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.5 }}
      className={`inline-flex ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}


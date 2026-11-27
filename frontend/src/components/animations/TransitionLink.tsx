import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { useMotionEngine } from '@/components/animations/MotionProvider';

/**
 * Explicit internal navigation link integrated with WEVAXIO's MotionProvider.
 */
export function TransitionLink({ to, onClick, ...rest }: LinkProps) {
  const { navigateWithTransition } = useMotionEngine();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    if (typeof to === 'string' && to.startsWith('/')) {
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      e.preventDefault();
      navigateWithTransition(to, {
        origin: {
          xPct: Math.max(5, Math.min(95, (e.clientX / vw) * 100)),
          yPct: Math.max(5, Math.min(95, (e.clientY / vh) * 100)),
        },
      });
    }
  };

  return <Link to={to} onClick={handleClick} {...rest} />;
}

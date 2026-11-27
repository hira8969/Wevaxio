import { useCallback, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { MOTION_CONFIGURATION } from '@/constants/motionConfiguration';

/**
 * Lightweight spring-ready cursor-responsive pull for magnetic buttons & cards.
 */
export function useMagneticHover(
  strengthPx: number = MOTION_CONFIGURATION.intensity.magneticPullPx
) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      setOffset({ x: dx * strengthPx, y: dy * strengthPx });
    },
    [prefersReducedMotion, strengthPx]
  );

  const onMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  return { offset, onMouseMove, onMouseLeave, prefersReducedMotion };
}

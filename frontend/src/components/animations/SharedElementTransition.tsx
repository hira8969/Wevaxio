import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useMotionEngine } from '@/components/animations/MotionProvider';
import { MOTION_CONFIGURATION } from '@/constants/motionConfiguration';

interface TargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Measures the destination `[data-shared-id]` element after navigation and
 * smoothly morphs the clicked source snapshot into the destination hero position.
 */
export function SharedElementTransition() {
  const { pathname } = useLocation();
  const { phase, sharedSnapshot, clearSharedSnapshot, isMobile, prefersReducedMotion } =
    useMotionEngine();
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sharedSnapshot) {
      setTargetRect(null);
      return;
    }

    if (phase === 'exiting') {
      const raf = window.requestAnimationFrame(() => {
        const dest = document.querySelector<HTMLElement>(
          `[data-shared-id="${CSS.escape(sharedSnapshot.sharedId)}"]`
        );
        if (dest) {
          const r = dest.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            setTargetRect({
              left: r.left,
              top: r.top,
              width: r.width,
              height: r.height,
            });
            return;
          }
        }
        // Fallback: gently expand near center-top if destination lacks matching target
        setTargetRect(null);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    if (phase === 'idle') {
      setTargetRect(null);
      clearSharedSnapshot();
    }
  }, [phase, pathname, sharedSnapshot, clearSharedSnapshot, prefersReducedMotion]);

  if (prefersReducedMotion || !sharedSnapshot || phase === 'idle') {
    return null;
  }

  const { rect, imageSrc, title } = sharedSnapshot;
  const duration =
    MOTION_CONFIGURATION.durations.sharedMorphSec *
    (isMobile ? MOTION_CONFIGURATION.durations.mobileDurationScale : 1);

  const dest = targetRect || {
    left: Math.max(24, window.innerWidth * 0.5 - rect.width * 0.65),
    top: 120,
    width: Math.min(window.innerWidth - 48, rect.width * 1.3),
    height: rect.height * 1.3,
  };

  return (
    <motion.div
      aria-hidden="true"
      className="fixed z-[105] pointer-events-none overflow-hidden rounded-2xl border border-[#FF6A00]/40 bg-[#0A0B12] shadow-2xl"
      initial={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        opacity: 1,
      }}
      animate={
        phase === 'entering'
          ? {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            scale: 1.03,
            opacity: 1,
          }
          : {
            left: dest.left,
            top: dest.top,
            width: dest.width,
            height: dest.height,
            scale: 1,
            opacity: targetRect ? 0.96 : 0,
          }
      }
      transition={{ duration, ease: MOTION_CONFIGURATION.easing.cinematic }}
    >
      {imageSrc ? (
        <img src={imageSrc} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#0B0D17] via-[#141624] to-[#1B1142] p-6">
          {title && (
            <span className="font-display text-lg font-semibold text-white text-center">
              {title}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}


import React, { Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import { InfiniteFrameOverlay } from '@/components/animations/InfiniteFrameOverlay';
import { useMotionEngine } from '@/components/animations/MotionProvider';
import { SharedElementTransition } from '@/components/animations/SharedElementTransition';
import { MOTION_CONFIGURATION } from '@/constants/motionConfiguration';

const MotionScene = lazy(() =>
  import('@/components/animations/MotionScene').then((m) => ({ default: m.MotionScene }))
);

/**
 * Coordinates the WEVAXIO Infinite Frame Portal, optional 3D scene,
 * and Shared Element Morphing during intentional route navigation.
 */
export function TransitionOverlay() {
  const { phase, choreography, origin, isMobile, prefersReducedMotion } = useMotionEngine();

  if (prefersReducedMotion || phase === 'idle') {
    return null;
  }

  const isEntering = phase === 'entering';
  const scale = isMobile ? MOTION_CONFIGURATION.durations.mobileDurationScale : 1;
  const duration =
    (isEntering ? MOTION_CONFIGURATION.durations.enterSec : MOTION_CONFIGURATION.durations.exitSec) *
    scale;

  const accentHex =
    choreography.accentTone === 'electric'
      ? MOTION_CONFIGURATION.colors.electric
      : choreography.accentTone === 'violet'
        ? MOTION_CONFIGURATION.colors.violet
        : MOTION_CONFIGURATION.colors.orangePrimary;

  const show3DScene =
    !isMobile &&
    choreography.enable3DPortal &&
    choreography.style !== 'shared-expand';

  return (
    <>
      <AnimatePresence>
        {choreography.style !== 'shared-expand' && (
          <InfiniteFrameOverlay
            phase={phase}
            choreography={choreography}
            origin={origin}
            duration={duration}
            isMobile={isMobile}
          />
        )}
      </AnimatePresence>

      {show3DScene && (
        <div className="fixed inset-0 z-[101] pointer-events-none">
          <Suspense fallback={null}>
            <MotionScene
              entering={isEntering}
              enableParticles={choreography.enableParticles}
              enablePortal={choreography.enable3DPortal}
              accentHex={accentHex}
            />
          </Suspense>
        </div>
      )}

      <SharedElementTransition />
    </>
  );
}

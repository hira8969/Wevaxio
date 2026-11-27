import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useMotionEngine } from '@/components/animations/MotionProvider';
import { MOTION_CONFIGURATION } from '@/constants/motionConfiguration';

interface PageRevealControllerProps {
  children: React.ReactNode;
}

/**
 * Orchestrates outgoing depth recede and destination page staggered entrance
 * once per route change. Skips entrance delay on initial page load.
 */
export function PageRevealController({ children }: PageRevealControllerProps) {
  const { pathname } = useLocation();
  const { phase, direction, isMobile, prefersReducedMotion } = useMotionEngine();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  // Outgoing dimensional depth recede during portal closure
  useEffect(() => {
    if (prefersReducedMotion || isMobile || !containerRef.current) return;
    if (phase === 'entering') {
      gsap.to(containerRef.current, {
        scale: 0.985,
        opacity: 0.6,
        duration: MOTION_CONFIGURATION.durations.enterSec * 0.85,
        ease: 'power2.inOut',
      });
    } else if (phase === 'idle') {
      gsap.set(containerRef.current, { clearProps: 'transform,opacity' });
    }
  }, [phase, isMobile, prefersReducedMotion]);

  // Destination page staggered reveal
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const root = containerRef.current;
      if (!root) return;

      const yOffset = direction === 'backward' ? -18 : 26;
      const duration =
        MOTION_CONFIGURATION.durations.revealSec *
        (isMobile ? MOTION_CONFIGURATION.durations.mobileDurationScale : 1);

      gsap.fromTo(
        root,
        { opacity: 0.25, scale: isMobile ? 1 : 0.985 },
        {
          opacity: 1,
          scale: 1,
          duration: duration * 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      const firstSection = root.querySelector('section');
      if (firstSection && !isMobile) {
        const heroTargets = firstSection.querySelectorAll('h1, h2, p');
        if (heroTargets.length > 0) {
          gsap.fromTo(
            Array.from(heroTargets).slice(0, 4),
            { opacity: 0, y: yOffset },
            {
              opacity: 1,
              y: 0,
              duration,
              stagger: 0.065,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [pathname, direction, isMobile, prefersReducedMotion]);

  return <div ref={containerRef}>{children}</div>;
}

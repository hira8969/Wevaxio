import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import {
  MOTION_CONFIGURATION,
  resolveRouteChoreography,
  type RouteChoreography,
  type TransitionDirection,
} from '@/constants/motionConfiguration';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export type MotionPhase = 'idle' | 'entering' | 'exiting';

export interface ClickOrigin {
  xPct: number;
  yPct: number;
}

export interface SharedElementSnapshot {
  sharedId: string;
  rect: { left: number; top: number; width: number; height: number };
  imageSrc?: string;
  title?: string;
}

interface MotionContextValue {
  phase: MotionPhase;
  direction: TransitionDirection;
  choreography: RouteChoreography;
  origin: ClickOrigin;
  sharedSnapshot: SharedElementSnapshot | null;
  isTransitioning: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  navigateWithTransition: (
    to: string,
    options?: { origin?: ClickOrigin; sharedSnapshot?: SharedElementSnapshot | null }
  ) => void;
  clearSharedSnapshot: () => void;
}

const MotionContext = createContext<MotionContextValue | undefined>(undefined);

function extractSharedSnapshot(anchor: HTMLAnchorElement): SharedElementSnapshot | null {
  const sharedSource =
    anchor.querySelector<HTMLElement>('[data-shared-id]') ||
    anchor.closest<HTMLElement>('[data-shared-container]')?.querySelector<HTMLElement>('[data-shared-id]');
  if (!sharedSource) return null;

  const sharedId = sharedSource.dataset.sharedId;
  if (!sharedId) return null;

  const rect = sharedSource.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  const img = sharedSource.querySelector<HTMLImageElement>('img');
  return {
    sharedId,
    rect: {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    },
    imageSrc: img?.currentSrc || img?.src || undefined,
    title: sharedSource.dataset.sharedTitle,
  };
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isMobile = useMediaQuery('(max-width: 767px)');

  const [phase, setPhase] = useState<MotionPhase>('idle');
  const [direction, setDirection] = useState<TransitionDirection>('forward');
  const [origin, setOrigin] = useState<ClickOrigin>({ xPct: 50, yPct: 12 });
  const [sharedSnapshot, setSharedSnapshot] = useState<SharedElementSnapshot | null>(null);
  const [choreography, setChoreography] = useState<RouteChoreography>({
    style: 'infinite-frame',
    enableParticles: false,
    enable3DPortal: false,
    accentTone: 'orange',
    destinationLabel: 'WEVAXIO · PLATFORM',
  });

  const phaseRef = useRef<MotionPhase>('idle');
  const timersRef = useRef<number[]>([]);
  const historyDepthRef = useRef<number>(0);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Track browser back/forward direction for non-blocking reverse reveal
  useEffect(() => {
    const onPopState = () => {
      setDirection('backward');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const clearSharedSnapshot = useCallback(() => {
    setSharedSnapshot(null);
  }, []);

  const navigateWithTransition = useCallback(
    (
      to: string,
      options?: { origin?: ClickOrigin; sharedSnapshot?: SharedElementSnapshot | null }
    ) => {
      if (!to) return;
      const currentFull = `${location.pathname}${location.search}${location.hash}`;
      if (to === currentFull || to === location.pathname) return;

      // Guard against duplicate triggers on rapid double-clicks
      if (phaseRef.current !== 'idle') return;

      if (prefersReducedMotion) {
        navigate(to);
        return;
      }

      clearTimers();
      const snapshot = options?.sharedSnapshot ?? null;
      const nextChoreography = resolveRouteChoreography(
        location.pathname,
        to,
        Boolean(snapshot)
      );

      setDirection('forward');
      historyDepthRef.current += 1;
      setOrigin(options?.origin || { xPct: 50, yPct: 14 });
      setSharedSnapshot(snapshot);
      setChoreography(nextChoreography);

      phaseRef.current = 'entering';
      setPhase('entering');

      const scale = isMobile ? MOTION_CONFIGURATION.durations.mobileDurationScale : 1;
      const enterMs = Math.round(MOTION_CONFIGURATION.durations.enterSec * 1000 * scale);
      const exitMs = Math.round(MOTION_CONFIGURATION.durations.exitSec * 1000 * scale);

      const navTimer = window.setTimeout(() => {
        navigate(to);
        phaseRef.current = 'exiting';
        setPhase('exiting');

        const doneTimer = window.setTimeout(() => {
          phaseRef.current = 'idle';
          setPhase('idle');
        }, exitMs);
        timersRef.current.push(doneTimer);
      }, enterMs);

      const failsafeTimer = window.setTimeout(() => {
        phaseRef.current = 'idle';
        setPhase('idle');
        setSharedSnapshot(null);
      }, MOTION_CONFIGURATION.durations.failsafeTimeoutMs);

      timersRef.current.push(navTimer, failsafeTimer);
    },
    [
      clearTimers,
      isMobile,
      location.hash,
      location.pathname,
      location.search,
      navigate,
      prefersReducedMotion,
    ]
  );

  // Centralized NavigationTransitionManager: capture-phase interception for internal links
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute('download') || anchor.dataset.noTransition === 'true') return;
      if (anchor.target && anchor.target !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || !rawHref.startsWith('/') || rawHref.startsWith('//')) return;
      if (rawHref === '/sitemap.xml') return;

      const [pathPart] = rawHref.split('#');
      if (!pathPart && rawHref.startsWith('#')) return;
      if (pathPart === location.pathname && rawHref.includes('#')) return;

      const currentFull = `${location.pathname}${location.search}${location.hash}`;
      if (rawHref === currentFull || rawHref === location.pathname) return;

      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      const clickOrigin: ClickOrigin = {
        xPct: Math.max(5, Math.min(95, (e.clientX / vw) * 100)),
        yPct: Math.max(5, Math.min(95, (e.clientY / vh) * 100)),
      };

      const snapshot = extractSharedSnapshot(anchor);

      e.preventDefault();
      navigateWithTransition(rawHref, { origin: clickOrigin, sharedSnapshot: snapshot });
    };

    document.addEventListener('click', onDocumentClick, true);
    return () => document.removeEventListener('click', onDocumentClick, true);
  }, [location.hash, location.pathname, location.search, navigateWithTransition]);

  const value = useMemo<MotionContextValue>(
    () => ({
      phase,
      direction,
      choreography,
      origin,
      sharedSnapshot,
      isTransitioning: phase !== 'idle',
      isMobile,
      prefersReducedMotion,
      navigateWithTransition,
      clearSharedSnapshot,
    }),
    [
      phase,
      direction,
      choreography,
      origin,
      sharedSnapshot,
      isMobile,
      prefersReducedMotion,
      navigateWithTransition,
      clearSharedSnapshot,
    ]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export const NavigationTransitionManager = MotionProvider;

export function useMotionEngine() {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error('useMotionEngine must be used within MotionProvider');
  }
  return ctx;
}


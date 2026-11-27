/**
 * Centralized WEVAXIO Next-Generation Motion Configuration.
 *
 * Single source of truth for transition durations, easing curves,
 * route-aware choreography, 3D portal camera settings, particle budgets,
 * mobile scaling, and reduced-motion fallbacks.
 */

export type TransitionStyle =
  | 'infinite-frame'
  | 'liquid-morph'
  | 'portal-3d'
  | 'shared-expand'
  | 'directional-mask'
  | 'architectural-panel'
  | 'minimal-dimensional';

export type TransitionDirection = 'forward' | 'backward';

export interface RouteChoreography {
  style: TransitionStyle;
  enableParticles: boolean;
  enable3DPortal: boolean;
  accentTone: 'orange' | 'electric' | 'violet';
  destinationLabel: string;
}

const ROUTE_LABEL_MAP: Record<string, string> = {
  '/': 'HOME · OVERVIEW',
  '/products': 'PRODUCTS · SUITE',
  '/solutions': 'SOLUTIONS · ARCHITECTURE',
  '/services': 'SERVICES · ENGINEERING',
  '/industries': 'INDUSTRIES · SECTORS',
  '/pricing': 'PRICING · LICENSING',
  '/portfolio': 'PORTFOLIO · CASE STUDIES',
  '/about': 'ABOUT · WEVAXIO',
  '/contact': 'CONTACT · STUDIO',
  '/request-demo': 'DEMO · WALKTHROUGH',
  '/prototypes': 'PROTOTYPES · LAB',
  '/technologies': 'TECHNOLOGY · UNIVERSE',
  '/blog': 'INSIGHTS · JOURNAL',
  '/process': 'PROCESS · DELIVERY',
};

export function resolveDestinationLabel(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  if (ROUTE_LABEL_MAP[clean]) return ROUTE_LABEL_MAP[clean];
  if (clean.startsWith('/products/')) return 'PRODUCT · SPECIFICATION';
  if (clean.startsWith('/services/')) return 'SERVICE · CAPABILITY';
  if (clean.startsWith('/projects/')) return 'CASE STUDY · ARCHITECTURE';
  if (clean.startsWith('/blog/')) return 'ARTICLE · INSIGHTS';
  return 'WEVAXIO · PLATFORM';
}

export const MOTION_CONFIGURATION = {
  durations: {
    enterSec: 0.55,
    exitSec: 0.62,
    sharedMorphSec: 0.65,
    revealSec: 0.68,
    mobileDurationScale: 0.72,
    reducedMotionSec: 0.16,
    failsafeTimeoutMs: 2200,
  },
  easing: {
    cinematic: [0.76, 0, 0.24, 1] as const,
    liquid: [0.65, 0, 0.35, 1] as const,
    reveal: [0.22, 1, 0.36, 1] as const,
  },
  colors: {
    backdrop: '#050508',
    surfaceDark: '#0A0B12',
    orangePrimary: '#FF6A00',
    orangeDeep: '#E85D04',
    orangeLight: '#FF914D',
    orangeGlow: 'rgba(255, 106, 0, 0.28)',
    electric: '#38BDF8',
    violet: '#A855F7',
  },
  particles: {
    desktopCount: 140,
    mobileCount: 0,
  },
  camera: {
    startZ: 7.5,
    targetZ: 3.2,
    fov: 44,
  },
  intensity: {
    parallaxPx: 14,
    magneticPullPx: 6,
  },
  mobile: {
    disable3DPortal: true,
    disableParticles: true,
    disableBlur: true,
  },
} as const;

// Backwards-compatible alias for existing imports
export const MOTION_CONFIG = {
  durations: {
    enterSec: MOTION_CONFIGURATION.durations.enterSec,
    exitSec: MOTION_CONFIGURATION.durations.exitSec,
    settleSec: MOTION_CONFIGURATION.durations.revealSec,
    mobileScale: MOTION_CONFIGURATION.durations.mobileDurationScale,
    reducedSec: MOTION_CONFIGURATION.durations.reducedMotionSec,
    failsafeMs: MOTION_CONFIGURATION.durations.failsafeTimeoutMs,
  },
  easing: MOTION_CONFIGURATION.easing,
  overlayColors: {
    backdrop: MOTION_CONFIGURATION.colors.backdrop,
    orangePrimary: MOTION_CONFIGURATION.colors.orangePrimary,
    orangeDeep: MOTION_CONFIGURATION.colors.orangeDeep,
    orangeLight: MOTION_CONFIGURATION.colors.orangeLight,
    borderAccent: MOTION_CONFIGURATION.colors.orangeGlow,
  },
};

export function resolveRouteChoreography(
  fromPath: string,
  toPath: string,
  hasSharedElement: boolean
): RouteChoreography {
  const target = toPath.split('?')[0].split('#')[0];
  const destinationLabel = resolveDestinationLabel(target);

  if (hasSharedElement) {
    return {
      style: 'shared-expand',
      enableParticles: false,
      enable3DPortal: false,
      accentTone: 'orange',
      destinationLabel,
    };
  }

  if (target === '/services' || target.startsWith('/services/')) {
    return {
      style: 'infinite-frame',
      enableParticles: true,
      enable3DPortal: false,
      accentTone: 'electric',
      destinationLabel,
    };
  }

  if (target === '/solutions' || target === '/industries' || target.startsWith('/industries')) {
    return {
      style: 'infinite-frame',
      enableParticles: true,
      enable3DPortal: false,
      accentTone: 'violet',
      destinationLabel,
    };
  }

  if (target === '/pricing' || target === '/products' || target === '/' || target === '/portfolio') {
    return {
      style: 'infinite-frame',
      enableParticles: true,
      enable3DPortal: false,
      accentTone: 'orange',
      destinationLabel,
    };
  }

  if (target.startsWith('/products/')) {
    return {
      style: 'shared-expand',
      enableParticles: false,
      enable3DPortal: false,
      accentTone: 'orange',
      destinationLabel,
    };
  }

  if (fromPath === '/about' && target === '/contact') {
    return {
      style: 'infinite-frame',
      enableParticles: false,
      enable3DPortal: false,
      accentTone: 'orange',
      destinationLabel,
    };
  }

  return {
    style: 'infinite-frame',
    enableParticles: false,
    enable3DPortal: false,
    accentTone: 'orange',
    destinationLabel,
  };
}


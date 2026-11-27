import React from 'react';
import { motion } from 'framer-motion';
import { WevaxioLogo } from '@/components/common/WevaxioLogo';
import { MOTION_CONFIGURATION, type RouteChoreography } from '@/constants/motionConfiguration';
import type { ClickOrigin, MotionPhase } from '@/components/animations/MotionProvider';

interface InfiniteFrameOverlayProps {
  phase: Exclude<MotionPhase, 'idle'>;
  choreography: RouteChoreography;
  origin: ClickOrigin;
  duration: number;
  isMobile: boolean;
}

const ACCENT_STYLES: Record<
  RouteChoreography['accentTone'],
  { glow: string; secondary: string; badgeBorder: string; badgeText: string }
> = {
  orange: {
    glow: 'rgba(255, 106, 0, 0.24)',
    secondary: '#FF914D',
    badgeBorder: 'rgba(255, 106, 0, 0.45)',
    badgeText: '#FFB77A',
  },
  electric: {
    glow: 'rgba(56, 189, 248, 0.22)',
    secondary: '#38BDF8',
    badgeBorder: 'rgba(56, 189, 248, 0.45)',
    badgeText: '#7DD3FC',
  },
  violet: {
    glow: 'rgba(168, 85, 247, 0.22)',
    secondary: '#A855F7',
    badgeBorder: 'rgba(168, 85, 247, 0.45)',
    badgeText: '#D8B4FE',
  },
};

/**
 * WEVAXIO Infinite Frame Portal:
 * Precision diagonal ribbon geometry + radial iris reveal + destination chapter seal.
 */
export function InfiniteFrameOverlay({
  phase,
  choreography,
  origin,
  duration,
  isMobile,
}: InfiniteFrameOverlayProps) {
  const isEntering = phase === 'entering';
  const accent = ACCENT_STYLES[choreography.accentTone];

  return (
    <motion.div
      key="wvx-infinite-frame"
      aria-hidden="true"
      initial={{
        clipPath: `circle(0% at ${origin.xPct}% ${origin.yPct}%)`,
      }}
      animate={{
        clipPath: isEntering
          ? `circle(155% at ${origin.xPct}% ${origin.yPct}%)`
          : 'circle(0% at 50% 50%)',
      }}
      transition={{
        duration,
        ease: MOTION_CONFIGURATION.easing.cinematic,
      }}
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: MOTION_CONFIGURATION.colors.backdrop }}
    >
      {/* Subtle architectural hairline grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient radial depth glow */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isEntering ? 1 : 0 }}
        transition={{ duration: duration * 0.85, ease: 'easeOut' }}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accent.glow} 0%, rgba(232, 93, 4, 0.08) 34%, transparent 70%)`,
        }}
      />

      {/* Two intersecting W-inspired diagonal geometric ribbons */}
      {!isMobile && (
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="wvx-ribbon-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={MOTION_CONFIGURATION.colors.orangeDeep} stopOpacity="0" />
              <stop offset="35%" stopColor={MOTION_CONFIGURATION.colors.orangePrimary} stopOpacity="0.42" />
              <stop offset="70%" stopColor={accent.secondary} stopOpacity="0.65" />
              <stop offset="100%" stopColor={MOTION_CONFIGURATION.colors.orangeLight} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wvx-ribbon-b" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={accent.secondary} stopOpacity="0" />
              <stop offset="40%" stopColor={MOTION_CONFIGURATION.colors.orangePrimary} stopOpacity="0.36" />
              <stop offset="75%" stopColor={MOTION_CONFIGURATION.colors.orangeDeep} stopOpacity="0.58" />
              <stop offset="100%" stopColor={MOTION_CONFIGURATION.colors.orangeLight} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Ribbon 1: Top-left to bottom-right diagonal sweep */}
          <motion.path
            d="M -120,-80 L 540,380 L 1320,820"
            fill="none"
            stroke="url(#wvx-ribbon-a)"
            strokeWidth="56"
            strokeLinecap="round"
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0.2 }}
            animate={{
              pathLength: isEntering ? 1 : 0.4,
              pathOffset: isEntering ? 0 : 0.7,
              opacity: isEntering ? 1 : 0,
            }}
            transition={{ duration: duration * 0.95, ease: MOTION_CONFIGURATION.easing.liquid }}
          />

          {/* Ribbon 2: Bottom-left to top-right intersecting sweep */}
          <motion.path
            d="M -120,760 L 620,340 L 1320,-60"
            fill="none"
            stroke="url(#wvx-ribbon-b)"
            strokeWidth="44"
            strokeLinecap="round"
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0.2 }}
            animate={{
              pathLength: isEntering ? 1 : 0.4,
              pathOffset: isEntering ? 0 : 0.7,
              opacity: isEntering ? 1 : 0,
            }}
            transition={{
              duration: duration * 0.95,
              delay: isEntering ? 0.04 : 0,
              ease: MOTION_CONFIGURATION.easing.liquid,
            }}
          />

          {/* Precision hairlines framing the intersection */}
          <motion.path
            d="M -80,360 L 1280,360"
            fill="none"
            stroke={accent.secondary}
            strokeOpacity="0.18"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isEntering ? 1 : 0 }}
            transition={{ duration: duration * 0.85, ease: MOTION_CONFIGURATION.easing.reveal }}
          />
        </svg>
      )}

      {/* Corner architectural reticles */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: isEntering ? 0.7 : 0, scale: isEntering ? 1 : 1.04 }}
          transition={{ duration: duration * 0.8, ease: MOTION_CONFIGURATION.easing.reveal }}
          className="absolute inset-6 md:inset-10 pointer-events-none"
        >
          <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-white/25" />
          <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-white/25" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/25" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/25" />
        </motion.div>
      )}

      {/* Center Brand Mark & Destination Chapter Seal */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.92 }}
        animate={{
          opacity: isEntering ? 1 : 0,
          y: isEntering ? 0 : -10,
          scale: isEntering ? 1 : 1.05,
        }}
        transition={{ duration: duration * 0.72, ease: MOTION_CONFIGURATION.easing.reveal }}
        className="relative z-10 flex flex-col items-center gap-4 px-6 text-center"
      >
        <div
          className="rounded-2xl border px-5 py-4 bg-[#0A0B12]/90 shadow-[0_0_50px_rgba(255,106,0,0.18)]"
          style={{ borderColor: accent.badgeBorder }}
        >
          <WevaxioLogo size="lg" showWordmark={false} animated={false} />
        </div>

        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-white/20" />
          <span
            className="font-mono text-[11px] uppercase tracking-[0.28em]"
            style={{ color: accent.badgeText }}
          >
            {choreography.destinationLabel}
          </span>
          <span className="h-px w-6 bg-white/20" />
        </div>
      </motion.div>
    </motion.div>
  );
}


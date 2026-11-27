import React from 'react';
import { resolveMediaUrl } from '@/lib/api';

interface ArtworkVisualProps {
  imageUrl?: string;
  title: string;
  category?: string;
  seedKey?: string;
  variant?: 'default' | 'product';
  imageFit?: 'cover' | 'contain';
  overlay?: boolean;
  className?: string;
}

const BRAND_PALETTES = [
  { primary: '#E85D04', secondary: '#FF914D', bg: '#FFF0E3', grid: 'rgba(25,25,25,0.055)', stroke: '#191919' },
  { primary: '#FF6A00', secondary: '#FFB77A', bg: '#FFF0E3', grid: 'rgba(25,25,25,0.055)', stroke: '#191919' },
  { primary: '#FF7518', secondary: '#FFD0A8', bg: '#F7F5F2', grid: 'rgba(25,25,25,0.055)', stroke: '#191919' },
  { primary: '#E85D04', secondary: '#FFB77A', bg: '#FFFFFF', grid: 'rgba(25,25,25,0.055)', stroke: '#191919' },
];

const PRODUCT_PALETTES = [
  { primary: '#FF6A00', secondary: '#FF914D', bg: '#11100F', grid: 'rgba(255,240,227,0.075)', stroke: '#FFF0E3' },
  { primary: '#E85D04', secondary: '#FFB77A', bg: '#171310', grid: 'rgba(255,240,227,0.075)', stroke: '#FFF0E3' },
  { primary: '#FF7518', secondary: '#FFD0A8', bg: '#141210', grid: 'rgba(255,240,227,0.075)', stroke: '#FFF0E3' },
  { primary: '#FF6A00', secondary: '#FFB77A', bg: '#100F0E', grid: 'rgba(255,240,227,0.075)', stroke: '#FFF0E3' },
];

function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function ArtworkVisual({
  imageUrl,
  title,
  category,
  seedKey,
  variant = 'default',
  imageFit = 'cover',
  overlay = true,
  className = '',
}: ArtworkVisualProps) {
  const resolved = resolveMediaUrl(imageUrl);

  if (resolved) {
    return (
      <div className={`relative overflow-hidden bg-wvx-surface ${className}`}>
        <img
          src={resolved}
          alt={title}
          loading="lazy"
          className={`h-full w-full ${
            imageFit === 'contain' ? 'object-contain' : 'object-cover object-top'
          } transition-transform duration-700 ease-out ${
            imageFit === 'cover' ? 'group-hover:scale-105' : ''
          }`}
        />
        {overlay && variant === 'product' && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(232,93,4,0.2), transparent 48%, rgba(255,106,0,0.12))',
            }}
          />
        )}
        {overlay && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        )}
      </div>
    );
  }

  const hash = hashSeed(seedKey || title);
  const palettes = variant === 'product' ? PRODUCT_PALETTES : BRAND_PALETTES;
  const palette = palettes[hash % palettes.length];
  const angle = (hash % 60) + 15;
  const cx = 240 + (hash % 120);
  const cy = 120 + (hash % 80);

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: palette.bg }}
    >
      <svg
        viewBox="0 0 600 360"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${hash}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.primary} stopOpacity="0.22" />
            <stop offset="100%" stopColor={palette.secondary} stopOpacity="0.08" />
          </linearGradient>
          <pattern id={`grid-${hash}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke={palette.grid} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="360" fill={palette.bg} />
        <rect width="600" height="360" fill={`url(#grid-${hash})`} />

        <g transform={`rotate(${angle} ${cx} ${cy})`}>
          <rect
            x={cx - 110}
            y={cy - 110}
            width="220"
            height="220"
            rx="28"
            fill={`url(#grad-${hash})`}
            stroke={palette.primary}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle
            cx={cx + 55}
            cy={cy - 45}
            r="72"
            fill="none"
            stroke={palette.secondary}
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <polygon
            points={`${cx},${cy - 70} ${cx + 68},${cy + 48} ${cx - 68},${cy + 48}`}
            fill="none"
            stroke={palette.stroke}
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
        </g>

        <line
          x1="40"
          y1="312"
          x2="560"
          y2="312"
          stroke={palette.grid}
          strokeWidth="1.2"
        />
      </svg>
      {category && (
        <span
          className={`absolute bottom-4 left-4 rounded-md border px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm ${
            variant === 'product'
              ? 'product-artwork-category'
              : 'border-wvx-border bg-wvx-surface/90 text-wvx-secondary'
          }`}
        >
          {category}
        </span>
      )}
    </div>
  );
}

import React from 'react';
import type { TechBrandAsset } from '@/data/technologyUniverse';

interface TechLogoMarkProps {
  name: string;
  brand?: TechBrandAsset;
  monogram: string;
  accentHex?: string;
  size?: 'sm' | 'md' | 'lg';
}

function normalizeContrastHex(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#E2E8F0';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.2 ? '#E2E8F0' : `#${clean}`;
}

export function TechLogoMark({
  name,
  brand,
  monogram,
  accentHex = '#38BDF8',
  size = 'md',
}: TechLogoMarkProps) {
  const boxClass =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-14 w-14 rounded-2xl'
        : 'h-10 w-10 rounded-xl';
  const svgDim = size === 'sm' ? 16 : size === 'lg' ? 28 : 20;
  const textClass =
    size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-[11px]';

  if (brand) {
    const color = normalizeContrastHex(brand.hex);
    return (
      <div
        className={`${boxClass} flex items-center justify-center border border-white/15 bg-[#0A0D18] shrink-0 shadow-sm`}
        title={`${name} — Official Brand Vector`}
      >
        <svg
          width={svgDim}
          height={svgDim}
          viewBox="0 0 24 24"
          fill={color}
          role="img"
          aria-label={brand.title || name}
        >
          <path d={brand.path} />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${boxClass} flex items-center justify-center border border-white/15 bg-[#0A0D18] shrink-0 font-mono font-semibold tracking-tight ${textClass}`}
      style={{ color: accentHex }}
      title={`${name} — Architecture Symbol`}
    >
      {monogram}
    </div>
  );
}

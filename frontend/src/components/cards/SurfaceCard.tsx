import React from 'react';

interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

/**
 * Reusable surface container backed by centralized WEVAXIO panel tokens.
 */
export function SurfaceCard({
  children,
  className = '',
  interactive = false,
}: SurfaceCardProps) {
  return (
    <div
      className={`surface-panel rounded-2xl p-6 ${
        interactive ? 'hover:border-wvx-accent/60 transition-colors' : ''
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}


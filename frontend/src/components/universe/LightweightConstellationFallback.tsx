import React, { useMemo } from 'react';
import { TECH_CATEGORIES } from '@/data/technologyUniverse';

interface LightweightConstellationFallbackProps {
  activeCategoryId: string | null;
  showConnections: boolean;
  onSelectCategory: (id: string) => void;
}

export function LightweightConstellationFallback({
  activeCategoryId,
  showConnections,
  onSelectCategory,
}: LightweightConstellationFallbackProps) {
  const nodes = useMemo(() => {
    const cx = 300;
    const cy = 200;
    return TECH_CATEGORIES.map((cat, idx) => {
      const ring = idx % 2 === 0 ? 152 : 104;
      const angle = (idx / TECH_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2;
      return {
        cat,
        x: cx + Math.cos(angle) * ring,
        y: cy + Math.sin(angle) * ring * 0.72,
      };
    });
  }, []);

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.cat.id, n])), [nodes]);

  const edges = useMemo(() => {
    const list: Array<{
      key: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      color: string;
      fromId: string;
      toId: string;
    }> = [];
    const seen = new Set<string>();
    for (const { cat, x, y } of nodes) {
      for (const targetId of cat.connectedTo) {
        const pair = [cat.id, targetId].sort().join('--');
        if (seen.has(pair)) continue;
        seen.add(pair);
        const dest = nodeMap.get(targetId);
        if (!dest) continue;
        list.push({
          key: pair,
          x1: x,
          y1: y,
          x2: dest.x,
          y2: dest.y,
          color: cat.accentHex,
          fromId: cat.id,
          toId: dest.cat.id,
        });
      }
    }
    return list;
  }, [nodes, nodeMap]);

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center bg-[#03040A] p-4 select-none">
      <svg
        viewBox="0 0 600 400"
        className="w-full h-full max-h-[420px]"
        role="img"
        aria-label="WEVAXIO Technology Constellation Interactive Map"
      >
        <ellipse
          cx="300"
          cy="200"
          rx="104"
          ry="75"
          fill="none"
          stroke="rgba(148,163,184,0.14)"
          strokeDasharray="3 5"
        />
        <ellipse
          cx="300"
          cy="200"
          rx="152"
          ry="110"
          fill="none"
          stroke="rgba(148,163,184,0.14)"
        />
        <circle
          cx="300"
          cy="200"
          r="24"
          fill="rgba(56,189,248,0.08)"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
        <circle cx="300" cy="200" r="6" fill="#A855F7" />

        {showConnections &&
          edges.map((e) => {
            const highlighted =
              activeCategoryId === e.fromId || activeCategoryId === e.toId;
            return (
              <line
                key={e.key}
                x1={e.x1}
                y1={e.y1}
                x2={e.x2}
                y2={e.y2}
                stroke={highlighted ? '#38BDF8' : e.color}
                strokeWidth={highlighted ? 1.8 : 0.75}
                strokeOpacity={activeCategoryId ? (highlighted ? 0.8 : 0.14) : 0.24}
              />
            );
          })}

        {nodes.map(({ cat, x, y }) => {
          const isSelected = cat.id === activeCategoryId;
          return (
            <g
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="cursor-pointer"
            >
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 17 : 12}
                fill={isSelected ? cat.accentHex : '#0B0E1A'}
                stroke={cat.accentHex}
                strokeWidth={isSelected ? 2 : 1.25}
                strokeOpacity={isSelected ? 1 : 0.75}
              />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fill={isSelected ? '#03040A' : '#E2E8F0'}
              >
                {cat.code}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 text-[11px] font-mono text-slate-400 text-center">
        Interactive 2D Constellation Mode — tap any category beacon (<span className="text-sky-400">A–S</span>) to explore its ecosystem
      </div>
    </div>
  );
}

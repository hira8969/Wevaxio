import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Compass,
  GitMerge,
  Info,
  Orbit,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LightweightConstellationFallback } from '@/components/universe/LightweightConstellationFallback';
import { TechLogoMark } from '@/components/universe/TechLogoMark';
import { TechnologyDetailPanel } from '@/components/universe/TechnologyDetailPanel';
import {
  ALL_TECH_ITEMS,
  ECOSYSTEM_HIGHLIGHTS,
  TECH_CATEGORIES,
  UNIVERSE_SCENES,
  type TechItem,
} from '@/data/technologyUniverse';

const LivingTechnologyGalaxyCanvas = lazy(() =>
  import('@/components/universe/LivingTechnologyGalaxyCanvas').then((m) => ({
    default: m.LivingTechnologyGalaxyCanvas,
  }))
);

gsap.registerPlugin(ScrollTrigger);

interface MagneticTechNodeProps {
  tech: TechItem;
  accentHex: string;
  selected: boolean;
  onSelect: (tech: TechItem) => void;
}

function MagneticTechNode({
  tech,
  accentHex,
  selected,
  onSelect,
}: MagneticTechNodeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: dx * 4.5, y: dy * 4.5 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(tech)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={prefersReducedMotion ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.5 }}
      className={`group text-left rounded-2xl p-4 border transition-colors flex flex-col justify-between gap-3 ${
        selected
          ? 'border-sky-400 bg-[#0D1326] shadow-lg shadow-blue-950/50'
          : 'border-white/10 bg-[#080B14]/90 hover:border-violet-400/55 hover:bg-[#0B0F1C]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <TechLogoMark
            name={tech.name}
            brand={tech.brand}
            monogram={tech.monogram}
            accentHex={accentHex}
            size="md"
          />
          <div className="min-w-0">
            <div className="font-display text-sm font-semibold text-white group-hover:text-sky-300 transition-colors truncate">
              {tech.name}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              {tech.categoryCode} · {tech.brand ? 'Brand Vector' : 'Spec Glyph'}
            </div>
          </div>
        </div>
        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
      </div>

      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{tech.mainPurpose}</p>
    </motion.button>
  );
}

interface TechnologyUniverseSectionProps {
  compact?: boolean;
}

export function TechnologyUniverseSection({
  compact = false,
}: TechnologyUniverseSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [sceneMode, setSceneMode] = useState<1 | 2 | 3>(1);
  const [userLockedScene, setUserLockedScene] = useState(false);
  const [awakenNonce, setAwakenNonce] = useState(0);
  const [resetNonce, setResetNonce] = useState(0);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showConnections, setShowConnections] = useState(true);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const updateViewport = () => setIsMobileViewport(window.innerWidth < 768);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || userLockedScene || activeCategoryId || !sectionRef.current) return;
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 65%',
      end: 'bottom 35%',
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.34) setSceneMode(1);
        else if (p < 0.7) setSceneMode(2);
        else setSceneMode(3);
      },
    });
    return () => trigger.kill();
  }, [prefersReducedMotion, userLockedScene, activeCategoryId]);

  const activeCategory = useMemo(
    () => TECH_CATEGORIES.find((c) => c.id === activeCategoryId) || null,
    [activeCategoryId]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_TECH_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.categoryTitle.toLowerCase().includes(q) ||
        item.mainPurpose.toLowerCase().includes(q) ||
        item.connections.some((c) => c.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const displayedTechs = useMemo(() => {
    if (searchQuery.trim()) return searchResults;
    if (activeCategory) return activeCategory.technologies;
    return [];
  }, [searchQuery, searchResults, activeCategory]);

  const handleSelectScene = (mode: 1 | 2 | 3) => {
    setUserLockedScene(true);
    setActiveCategoryId(null);
    setSceneMode(mode);
    if (mode === 1) {
      setAwakenNonce((n) => n + 1);
    }
    if (mode === 2) {
      setShowConnections(true);
    }
  };

  const handleSelectCategory = (catId: string | null) => {
    setUserLockedScene(true);
    setActiveCategoryId((prev) => (prev === catId ? null : catId));
    setSearchQuery('');
  };

  const handleSelectTech = (item: TechItem) => {
    setUserLockedScene(true);
    setActiveTech(item);
    setActiveCategoryId(item.categoryId);
  };

  const handleResetUniverse = () => {
    setUserLockedScene(false);
    setActiveCategoryId(null);
    setActiveTech(null);
    setSearchQuery('');
    setSceneMode(3);
    setResetNonce((n) => n + 1);
  };

  const currentSceneSpec = UNIVERSE_SCENES.find((s) => s.id === sceneMode) || UNIVERSE_SCENES[0];

  const fallbackConstellation = (
    <LightweightConstellationFallback
      activeCategoryId={activeCategoryId}
      showConnections={showConnections}
      onSelectCategory={(id) => handleSelectCategory(id)}
    />
  );

  return (
    <section
      ref={sectionRef}
      id="technology-universe"
      className="relative bg-[#03040A] text-slate-100 border-t border-white/10 py-20 md:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container-wvx relative z-10 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-sky-400">
              <Orbit className="w-3.5 h-3.5" />
              WEVAXIO — The Technology Universe
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.02] text-white">
              ENGINEERED WITH TECHNOLOGY. BUILT FOR WHAT&apos;S NEXT.
            </h2>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Explore the technologies powering modern digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {compact && (
              <Link
                to="/technologies"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-400/45 bg-sky-500/10 px-3.5 py-2 text-xs font-mono text-sky-200 hover:bg-sky-500/20 transition-colors"
              >
                Full Universe <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setShowConnections((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-mono transition-colors ${
                showConnections
                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-200'
                  : 'border-white/15 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              <GitMerge className="w-3.5 h-3.5" /> Connections
            </button>
            <button
              type="button"
              onClick={handleResetUniverse}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-mono text-slate-200 hover:border-violet-400/60 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-sky-400" /> Reset Universe
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {UNIVERSE_SCENES.map((sc) => {
            const active = sceneMode === sc.id && !activeCategoryId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScene(sc.id)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  active
                    ? 'border-sky-400/70 bg-[#0A0F20]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest">
                  <span className={active ? 'text-sky-400' : 'text-slate-400'}>{sc.code}</span>
                  {sc.id === 1 && <Sparkles className="w-3.5 h-3.5 text-violet-400" />}
                </div>
                <div className="font-display text-sm font-semibold text-white mt-1">
                  {sc.title}
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{sc.caption}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border border-white/15 bg-[#03040A] overflow-hidden shadow-2xl">
          <div className="px-5 py-3 border-b border-white/10 bg-[#060811] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 font-mono">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-slate-200">
                {activeCategory
                  ? `PORTAL ${activeCategory.code} · ${activeCategory.title.toUpperCase()} (${activeCategory.technologies.length})`
                  : `${currentSceneSpec.code} · ${currentSceneSpec.title.toUpperCase()}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
              {!prefersReducedMotion && (
                <span>
                  {isMobileViewport
                    ? 'Drag to orbit · Pinch to zoom · Tap any beacon'
                    : 'Drag to orbit · Scroll to zoom · Click any beacon'}
                </span>
              )}
              {activeCategoryId && (
                <button
                  type="button"
                  onClick={() => setActiveCategoryId(null)}
                  className="inline-flex items-center gap-1 rounded-md border border-sky-400/50 bg-sky-500/15 px-2.5 py-1 text-sky-200 hover:bg-sky-500/25"
                >
                  Exit Portal <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className={`w-full ${compact ? 'h-[430px] md:h-[500px]' : 'h-[460px] md:h-[560px]'}`}>
            {prefersReducedMotion ? (
              fallbackConstellation
            ) : (
              <Suspense fallback={fallbackConstellation}>
                <LivingTechnologyGalaxyCanvas
                  sceneMode={sceneMode}
                  awakenNonce={awakenNonce}
                  resetNonce={resetNonce}
                  activeCategoryId={activeCategoryId}
                  activeTechId={activeTech?.id || null}
                  showConnections={showConnections}
                  isMobile={isMobileViewport}
                  onSelectCategory={(id) => handleSelectCategory(id)}
                  onSelectTech={handleSelectTech}
                  fallback={fallbackConstellation}
                />
              </Suspense>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTech && (
            <TechnologyDetailPanel
              tech={activeTech}
              onClose={() => setActiveTech(null)}
              onSelectTech={handleSelectTech}
            />
          )}
        </AnimatePresence>

        <div className="space-y-5 pt-2">
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 md:items-center justify-between">
            <div className="flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-violet-300">
              <Compass className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Category Portals (A – S · {ALL_TECH_ITEMS.length} Entries)</span>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search React, Rust, MongoDB, K8s..."
                aria-label="Search technologies across categories"
                className="w-full rounded-xl border border-white/15 bg-[#080B14] pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear technology search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              className={`rounded-xl px-3.5 py-2 text-xs font-mono border transition-colors ${
                !activeCategoryId && !searchQuery
                  ? 'border-sky-400 bg-sky-500/15 text-white'
                  : 'border-white/10 bg-[#080B14] text-slate-400 hover:text-white hover:border-white/30'
              }`}
            >
              ALL PORTALS (19)
            </button>
            {TECH_CATEGORIES.map((cat) => {
              const selected = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-medium border transition-colors ${
                    selected
                      ? 'border-sky-400 bg-[#0F172A] text-white'
                      : 'border-white/10 bg-[#080B14] text-slate-400 hover:text-white hover:border-white/30'
                  }`}
                >
                  <span className="font-mono text-[10px] mr-1.5" style={{ color: cat.accentHex }}>
                    {cat.code}
                  </span>
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {searchQuery.trim() || activeCategory ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {searchQuery.trim()
                    ? `Search Matches (${displayedTechs.length})`
                    : `${activeCategory?.code}. ${activeCategory?.title}`}
                </h3>
                {activeCategory && !searchQuery.trim() && (
                  <p className="text-sm text-slate-400 mt-1">{activeCategory.summary}</p>
                )}
              </div>
              {activeCategory && !searchQuery.trim() && (
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                  <span>Connected to:</span>
                  {activeCategory.connectedTo.map((cid) => {
                    const target = TECH_CATEGORIES.find((c) => c.id === cid);
                    if (!target) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => handleSelectCategory(cid)}
                        className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-slate-200 hover:border-sky-400"
                      >
                        {target.code} · {target.shortTitle}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {displayedTechs.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#080B14] p-10 text-center text-sm text-slate-400">
                No technologies matched &quot;{searchQuery}&quot;.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {displayedTechs.map((tech) => {
                  const cat = TECH_CATEGORIES.find((c) => c.id === tech.categoryId);
                  return (
                    <MagneticTechNode
                      key={tech.id}
                      tech={tech}
                      accentHex={cat?.accentHex || '#38BDF8'}
                      selected={activeTech?.id === tech.id}
                      onSelect={handleSelectTech}
                    />
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TECH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className="group text-left rounded-2xl border border-white/10 bg-[#080B14]/90 p-5 hover:border-sky-400/50 hover:bg-[#0B0F1C] transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{ color: cat.accentHex }}
                    >
                      Portal {cat.code}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {cat.technologies.length} tools →
                    </span>
                  </div>
                  <div className="font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                    {cat.title}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{cat.summary}</p>
                  <div className="flex items-center gap-2 pt-1">
                    {cat.technologies.slice(0, 5).map((t) => (
                      <TechLogoMark
                        key={t.id}
                        name={t.name}
                        brand={t.brand}
                        monogram={t.monogram}
                        accentHex={cat.accentHex}
                        size="sm"
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#070912] p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-sky-400">
                Scene 02 · Modern Stack Architecture Bridges
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ECOSYSTEM_HIGHLIGHTS.map((bridge) => (
                  <div
                    key={bridge.from}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2"
                  >
                    <div className="font-mono text-[11px] text-slate-200 flex flex-wrap items-center gap-1.5">
                      <span className="text-sky-400">{bridge.from}</span>
                      <span className="text-slate-500">→</span>
                      <span className="text-violet-300">{bridge.via}</span>
                      <span className="text-slate-500">→</span>
                      <span className="text-sky-300">{bridge.to}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{bridge.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 flex items-start gap-3 text-xs text-slate-400">
          <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <span>
            <strong>Industry Technology Constellation:</strong> Presents established languages,
            frameworks, infrastructure platforms, and paradigms across modern software engineering.
            All brand marks remain property of their respective owners; display indicates ecosystem
            coverage rather than claimed vendor certification or active WEVAXIO deployment on every
            item.
          </span>
        </div>
      </div>
    </section>
  );
}

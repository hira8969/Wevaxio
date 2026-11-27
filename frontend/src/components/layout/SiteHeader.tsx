import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { SearchCommandModal } from '@/components/common/SearchCommandModal';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { WevaxioLogo } from '@/components/common/WevaxioLogo';
import { MagneticButton } from '@/components/buttons/MagneticButton';
import { IndustriesMegaMenu } from '@/components/navigation/IndustriesMegaMenu';
import { NavigationItem } from '@/components/navigation/NavigationItem';
import { ProductsMegaMenu } from '@/components/navigation/ProductsMegaMenu';
import { ServicesMegaMenu } from '@/components/navigation/ServicesMegaMenu';
import { SolutionsMegaMenu } from '@/components/navigation/SolutionsMegaMenu';
import { useSite } from '@/context/SiteContext';
import {
  getMegaMenuItemsForKey,
  getMegaMenuKeyForPath,
  type MegaMenuKey,
} from '@/data/megaNavigation';
import { useScrollThreshold } from '@/hooks/useScrollThreshold';

export function SiteHeader() {
  const { settings } = useSite();
  const { pathname } = useLocation();
  const scrolled = useScrollThreshold(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MegaMenuKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuKey | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(
    (key: MegaMenuKey | null) => {
      clearCloseTimer();
      setActiveMegaMenu(key);
    },
    [clearCloseTimer]
  );

  // Brief grace period prevents accidental closing when moving cursor diagonally into the panel
  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
    }, 140);
  }, [clearCloseTimer]);

  const closeMegaMenuNow = useCallback(() => {
    clearCloseTimer();
    setActiveMegaMenu(null);
  }, [clearCloseTimer]);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
    closeMegaMenuNow();
  }, [pathname, closeMegaMenuNow]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        closeMegaMenuNow();
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMegaMenuNow();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      clearCloseTimer();
    };
  }, [closeMegaMenuNow, clearCloseTimer]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const visibleLinks = useMemo(
    () =>
      [...(settings.navLinks || [])]
        .filter((l) => l.visible && l.path !== '/careers')
        .sort((a, b) => a.order - b.order),
    [settings.navLinks]
  );

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleCloseMegaMenu}
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
          scrolled ? 'surface-glass border-x-0 border-t-0 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container-wvx relative flex items-center justify-between gap-4">
          <Link to="/" aria-label="WEVAXIO home" className="shrink-0" onClick={closeMegaMenuNow}>
            <WevaxioLogo size="md" />
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
            {visibleLinks.map((item) => {
              const megaKey = getMegaMenuKeyForPath(item.path);
              return (
                <NavigationItem
                  key={item.path}
                  label={item.label}
                  path={item.path}
                  megaMenuKey={megaKey}
                  isOpen={megaKey !== null && activeMegaMenu === megaKey}
                  onMouseEnter={() => openMegaMenu(megaKey)}
                  onToggleMenu={() =>
                    openMegaMenu(activeMegaMenu === megaKey ? null : megaKey)
                  }
                  onCloseMenu={closeMegaMenuNow}
                />
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => {
                closeMegaMenuNow();
                setSearchOpen(true);
              }}
              aria-label="Search site"
              className="inline-flex items-center gap-2 rounded-lg border border-wvx-border bg-wvx-surface/80 px-2.5 py-2 text-xs text-wvx-muted hover:text-wvx-text hover:border-wvx-border-strong transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-wvx-accent" />
              <span className="hidden 2xl:inline">Search</span>
            </button>

            <MagneticButton>
              <Link
                to="/request-demo"
                onClick={closeMegaMenuNow}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-future px-4 py-2 text-xs md:text-sm font-medium text-white shadow-lg shadow-blue-950/30 hover:brightness-110 active:scale-[0.97] whitespace-nowrap transition-[filter,transform] duration-150"
              >
                <span>Request a Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden grid place-items-center h-10 w-10 rounded-lg border border-wvx-border bg-wvx-surface/85 text-wvx-text"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Viewport */}
        <AnimatePresence mode="wait">
          {activeMegaMenu && (
            <div
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleCloseMegaMenu}
              className="hidden xl:flex justify-center absolute left-0 right-0 top-full pt-3 px-4 pointer-events-none"
            >
              <div className="pointer-events-auto">
                {activeMegaMenu === 'services' && (
                  <ServicesMegaMenu onClose={closeMegaMenuNow} />
                )}
                {activeMegaMenu === 'industries' && (
                  <IndustriesMegaMenu onClose={closeMegaMenuNow} />
                )}
                {activeMegaMenu === 'products' && (
                  <ProductsMegaMenu onClose={closeMegaMenuNow} />
                )}
                {activeMegaMenu === 'solutions' && (
                  <SolutionsMegaMenu onClose={closeMegaMenuNow} />
                )}
              </div>
            </div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer with Expandable Accordions */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-wvx-canvas/95 backdrop-blur-xl xl:hidden pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {visibleLinks.map((item) => {
                const megaKey = getMegaMenuKeyForPath(item.path);
                if (!megaKey) {
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3 px-3 rounded-xl text-base font-display font-medium border-b border-wvx-border ${
                          isActive ? 'text-wvx-accent' : 'text-wvx-text'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-wvx-subtle" />
                    </NavLink>
                  );
                }

                const expanded = mobileExpanded === megaKey;
                const subItems = getMegaMenuItemsForKey(megaKey);

                return (
                  <div key={item.path} className="border-b border-wvx-border">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : megaKey)}
                      className="flex w-full items-center justify-between py-3 px-3 rounded-xl text-base font-display font-medium text-wvx-text"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-wvx-subtle transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-wvx-accent' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden pl-3 pr-2 pb-3 space-y-1.5"
                        >
                          {subItems.map((sub) => {
                            const Icon = sub.icon;
                            return (
                              <Link
                                key={sub.id}
                                to={sub.to}
                                className="flex items-start gap-3 rounded-lg p-2.5 bg-wvx-surface/70 border border-wvx-border"
                              >
                                <Icon className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2 text-sm font-medium text-wvx-text">
                                    <span>{sub.title}</span>
                                    {sub.comingSoon && (
                                      <span className="sample-chip rounded-full px-1.5 py-0.5 text-[9px] font-mono uppercase">
                                        Soon
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-wvx-muted">{sub.description}</p>
                                </div>
                              </Link>
                            );
                          })}
                          <Link
                            to={item.path}
                            className="inline-flex items-center gap-1.5 px-2.5 pt-1 text-xs font-semibold text-wvx-accent"
                          >
                            View all {item.label} <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-wvx-border bg-wvx-surface px-4 py-3">
                <span className="text-sm text-wvx-secondary">Interface Theme</span>
                <ThemeToggle showLabel />
              </div>
              <Link
                to="/request-demo"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-future py-3.5 text-sm font-semibold text-white"
              >
                Request a Demo <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/admin"
                className="flex w-full items-center justify-center rounded-xl border border-wvx-border py-3 text-sm text-wvx-secondary"
              >
                Admin Console
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchCommandModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

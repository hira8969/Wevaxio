import React from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import type { MegaMenuKey } from '@/data/megaNavigation';

interface NavigationItemProps {
  label: string;
  path: string;
  megaMenuKey: MegaMenuKey | null;
  isOpen: boolean;
  onMouseEnter: () => void;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

/**
 * Top-level desktop navigation item supporting direct links and mega menu triggers.
 */
export function NavigationItem({
  label,
  path,
  megaMenuKey,
  isOpen,
  onMouseEnter,
  onToggleMenu,
  onCloseMenu,
}: NavigationItemProps) {
  if (!megaMenuKey) {
    return (
      <NavLink
        to={path}
        end={path === '/'}
        onMouseEnter={onMouseEnter}
        onClick={onCloseMenu}
        className={({ isActive }) =>
          `relative px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
            isActive
              ? 'text-wvx-text bg-wvx-elevated'
              : 'text-wvx-muted hover:text-wvx-text hover:bg-wvx-elevated/60'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span>{label}</span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-wvx-accent"
              />
            )}
          </>
        )}
      </NavLink>
    );
  }

  return (
    <div className="relative" onMouseEnter={onMouseEnter}>
      <NavLink
        to={path}
        aria-expanded={isOpen}
        aria-controls={`mega-menu-${megaMenuKey}`}
        aria-haspopup="true"
        onClick={(e) => {
          // Toggle mega menu on first click if closed; navigate cleanly when already open or modifier-clicked
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !isOpen) {
            e.preventDefault();
            onToggleMenu();
          } else {
            onCloseMenu();
          }
        }}
        className={({ isActive }) =>
          `relative inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
            isActive || isOpen
              ? 'text-wvx-text bg-wvx-elevated'
              : 'text-wvx-muted hover:text-wvx-text hover:bg-wvx-elevated/60'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span>{label}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-wvx-accent' : 'text-wvx-subtle'
              }`}
            />
            {(isActive || isOpen) && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-wvx-accent"
              />
            )}
          </>
        )}
      </NavLink>
    </div>
  );
}


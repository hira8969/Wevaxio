import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
}

export function ThemeToggle({ showLabel = false }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex items-center gap-2 rounded-lg border border-wvx-border bg-wvx-surface/85 px-2.5 py-2 text-xs font-medium text-wvx-secondary hover:text-wvx-text hover:border-wvx-border-strong transition-colors"
    >
      {isDark ? (
        <Sun className="w-3.5 h-3.5 text-wvx-accent" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-wvx-accent" />
      )}
      {showLabel && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
    </button>
  );
}


import React from 'react';
import { Sun, Moon } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  theme,
  onToggle,
  className = '',
}) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-900/12 dark:border-white/15 bg-white/85 dark:bg-[#111318]/90 backdrop-blur-xl flex items-center justify-center text-white hover:border-[#2563EB]/45 dark:hover:border-[#60A5FA]/50 shadow-sm dark:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.7)] transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer shrink-0 ${className}`}
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #2563EB 0%, #0D9488 100%)'
          : 'linear-gradient(135deg, #1E293B 0%, #090A0D 100%)',
      }}
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
};

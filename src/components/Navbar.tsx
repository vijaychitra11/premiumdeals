import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatInr } from '../data/catalog';
import { ThemeToggle, ThemeMode } from './ThemeToggle';

export type ScreenId = 'intro' | 'choose' | 'store' | 'earn' | 'guide' | 'support';

interface NavbarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  onNavigate,
  cartCount,
  cartTotal,
  onOpenCart,
  theme,
  onToggleTheme,
}) => {
  const linkClass = (isActive: boolean) =>
    `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? 'text-slate-950 dark:text-white'
        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/10 dark:border-white/[0.08] bg-white/75 dark:bg-[#090A0D]/85 backdrop-blur-xl">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('choose')}
          className="font-display font-bold text-base sm:text-lg tracking-[-0.02em] text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          PREMIUM{' '}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] bg-clip-text text-transparent dark:bg-none dark:text-[#60A5FA]">
            DEALS
          </span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          <button
            type="button"
            onClick={() => onNavigate('choose')}
            className={linkClass(activeScreen === 'choose')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('store')}
            className={linkClass(activeScreen === 'store')}
          >
            Secret Deals
          </button>
          <button
            type="button"
            onClick={() => onNavigate('earn')}
            className={linkClass(activeScreen === 'earn' || activeScreen === 'guide')}
          >
            Money Earning
          </button>
          <button
            type="button"
            onClick={() => onNavigate('support')}
            className={linkClass(activeScreen === 'support')}
          >
            Support
          </button>
        </nav>

        {/* Zone 3: Theme symbol + Cart CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            data-cart-trigger="true"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 min-h-[38px] sm:min-h-[40px] rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tnum shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            <span aria-hidden="true" className="opacity-65">·</span>
            <span>{cartCount > 0 ? formatInr(cartTotal) : '0'}</span>
          </button>
        </div>
      </div>

      {/* Compact mobile single-row nav links */}
      <nav
        aria-label="Mobile sections"
        className="flex md:hidden items-center justify-around border-t border-slate-900/[0.08] dark:border-white/[0.06] px-3 h-10 text-xs font-medium"
      >
        <button
          type="button"
          onClick={() => onNavigate('choose')}
          className={linkClass(activeScreen === 'choose')}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onNavigate('store')}
          className={linkClass(activeScreen === 'store')}
        >
          Secret Deals
        </button>
        <button
          type="button"
          onClick={() => onNavigate('earn')}
          className={linkClass(activeScreen === 'earn' || activeScreen === 'guide')}
        >
          Money Earning
        </button>
        <button
          type="button"
          onClick={() => onNavigate('support')}
          className={linkClass(activeScreen === 'support')}
        >
          Support
        </button>
      </nav>
    </header>
  );
};

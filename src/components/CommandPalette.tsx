import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, ArrowRight, Compass } from 'lucide-react';
import { DEALS, DealItem, formatInr } from '../data/catalog';
import { GuideKey } from '../data/guides';
import { ScreenId } from './Navbar';
import { DealArtwork } from './DealArtwork';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectDeal: (deal: DealItem) => void;
  onOpenGuide: (key: GuideKey) => void;
  onOpenCart: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  meta: string;
  group: 'Navigation' | 'Deals';
  deal?: DealItem;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
  onSelectDeal,
  onOpenGuide,
  onOpenCart,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-choose',
        label: 'Home Hub',
        meta: 'Switch between Secret Deals and Money Earning',
        group: 'Navigation',
        action: () => onNavigate('choose'),
      },
      {
        id: 'nav-store',
        label: 'Secret Deals',
        meta: 'Browse all digital offers and guides',
        group: 'Navigation',
        action: () => onNavigate('store'),
      },
      {
        id: 'nav-earn',
        label: 'Money Earning',
        meta: 'Explore legitimate skill paths',
        group: 'Navigation',
        action: () => onNavigate('earn'),
      },
      {
        id: 'nav-support',
        label: 'Insta & Telegram Support',
        meta: 'Instagram (@premiumdeal_77) & Telegram bot support',
        group: 'Navigation',
        action: () => onNavigate('support'),
      },
      {
        id: 'nav-cart',
        label: 'Open Cart',
        meta: 'Review items and checkout with UPI',
        group: 'Navigation',
        action: onOpenCart,
      },
    ];

    const dealItems: CommandItem[] = DEALS.map((d) => ({
      id: `deal-${d.id}`,
      label: d.name,
      meta: `${d.category} · ${d.variant} · ${d.price !== null ? formatInr(d.price) : 'Out of stock'}`,
      group: 'Deals',
      deal: d,
      action: () => {
        onNavigate('store');
        onSelectDeal(d);
      },
    }));

    return [...navItems, ...dealItems];
  }, [onNavigate, onOpenCart, onSelectDeal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.meta} ${item.group}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-[#111318] shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 border-b border-slate-900/10 dark:border-white/[0.08]">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a deal, skill guide, or section..."
                className="w-full h-12 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[11px] text-slate-500 dark:text-slate-400 px-2 py-1 rounded border border-slate-900/12 dark:border-white/10 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto dark-scroll p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching items found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#EFF6FF] to-[#ECFDF5] text-slate-950 dark:bg-none dark:bg-[#1C2333] dark:text-white'
                          : 'text-slate-700 hover:bg-slate-900/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-slate-500 dark:text-slate-400 shrink-0">
                          {item.group === 'Deals' && item.deal ? (
                            <div className="w-7 h-7">
                              <DealArtwork deal={item.deal} compact />
                            </div>
                          ) : (
                            <div className="w-7 h-7 rounded-lg border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.04] dark:bg-white/[0.04] flex items-center justify-center">
                              <Compass className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                            </div>
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{item.label}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {item.meta}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-opacity ${
                          active
                            ? 'opacity-100 text-[#2563EB] dark:text-[#60A5FA]'
                            : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

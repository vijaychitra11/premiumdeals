import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Check, ArrowUpDown } from 'lucide-react';
import { DEALS, DealCategory, DealItem, formatInr } from '../data/catalog';
import { DealArtwork } from './DealArtwork';
import { PolicyStrip } from './PolicyStrip';
import { CartState } from './CartDrawer';

interface StoreViewProps {
  cart: CartState;
  onAddToCart: (deal: DealItem, sourceElement: HTMLElement | null) => void;
  onInspectDeal: (deal: DealItem) => void;
  onOpenCommandPalette: () => void;
}

const CATEGORIES: Array<'All' | DealCategory> = [
  'All',
  'Music',
  'Video',
  'Gift Cards',
  'Lifestyle',
  'Books',
  'Guides',
  'AI Tools',
];

export const StoreView: React.FC<StoreViewProps> = ({
  cart,
  onAddToCart,
  onInspectDeal,
  onOpenCommandPalette,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | DealCategory>('All');
  const [sort, setSort] = useState<'' | 'l' | 'h'>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const mediaRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const inStockDeals = useMemo(() => DEALS.filter((d) => d.price !== null), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DEALS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q ||
        `${item.name} ${item.description} ${item.category} ${item.variant}`
          .toLowerCase()
          .includes(q);
      return catMatch && textMatch;
    });

    if (sort) {
      return [...list].sort((a, b) => {
        const pa = a.price ?? 1e9;
        const pb = b.price ?? 1e9;
        return sort === 'l' ? pa - pb : pb - pa;
      });
    }
    return list;
  }, [query, category, sort]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rx = ((y / rect.height) - 0.5) * -4.5;
    const ry = ((x / rect.width) - 0.5) * 4.5;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  const triggerAdd = (deal: DealItem) => {
    onAddToCart(deal, mediaRefs.current[deal.id] || null);
    setJustAddedId(deal.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === deal.id ? null : curr));
    }, 1250);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      {/* Header block */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(2rem,4vw,2.875rem)] leading-[1.06] tracking-[-0.03em] text-slate-900 dark:text-white">
            Secret Deals
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Curated subscriptions, digital passes, and seller playbooks at direct pricing.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-slate-900/12 dark:border-white/10 bg-white/80 dark:bg-[#111318] hover:border-slate-900/25 dark:hover:border-white/25 text-xs text-slate-700 dark:text-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm dark:shadow-none"
          >
            <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Quick jump</span>
            <kbd className="font-mono text-[11px] text-slate-500 dark:text-slate-400">⌘K</kbd>
          </button>
        </div>
      </div>

      {/* Smooth live deals ticker */}
      <div
        aria-hidden="true"
        className="marquee-wrap overflow-hidden border-y border-slate-900/10 dark:border-white/[0.08] bg-white/65 dark:bg-[#111318]/70 backdrop-blur-sm py-2.5 mb-6"
      >
        <div className="animate-marquee text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 pr-7 whitespace-nowrap">
              {inStockDeals.map((d) => (
                <span key={`${dup}-${d.id}`} className="inline-flex items-center gap-2.5">
                  <span className="text-slate-900 dark:text-white">{d.name}</span>
                  <span className="text-slate-400 dark:text-slate-500">·</span>
                  <span className="text-slate-500 dark:text-slate-400">{d.variant}</span>
                  <span className="text-slate-400 dark:text-slate-500">·</span>
                  <span className="font-mono text-[#2563EB] dark:text-[#60A5FA] tnum">
                    {formatInr(d.price!)}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <PolicyStrip className="mb-7" />

      {/* Search, Segmented Category Tabs, and Sort */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search deals..."
              aria-label="Search deals"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-900/12 dark:border-white/10 bg-white/85 dark:bg-[#111318] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors"
            />
          </div>

          <div className="relative sm:w-52 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as '' | 'l' | 'h')}
              aria-label="Sort deals"
              className="w-full h-11 pl-10 pr-8 rounded-xl border border-slate-900/12 dark:border-white/10 bg-white/85 dark:bg-[#111318] text-sm text-slate-900 dark:text-white appearance-none cursor-pointer focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors"
            >
              <option value="">Featured</option>
              <option value="l">Price: low to high</option>
              <option value="h">Price: high to low</option>
            </select>
          </div>
        </div>

        {/* Interactive segmented filter tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Deal categories"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="categoryTabHighlight"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#DBEAFE] to-[#CCFBF1] border border-[#2563EB]/30 dark:bg-none dark:bg-[#1C2333] dark:border-[#3B82F6]/40"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-900/10 dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] p-10 text-center">
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            No deals match your search. Clear the filters to see everything.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setSort('');
            }}
            className="mt-4 px-4 py-2 rounded-lg border border-slate-900/15 dark:border-white/15 text-xs font-medium text-slate-900 dark:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((deal) => {
              const isInStock = deal.price !== null;
              const qtyInCart = cart[deal.id] || 0;
              const inCart = qtyInCart > 0;
              const isAdded = justAddedId === deal.id;

              return (
                <motion.article
                  key={deal.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                  className={`spotlight-card group rounded-2xl border overflow-hidden flex flex-col transition-[border-color,background-color,box-shadow] duration-200 shadow-sm dark:shadow-none hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)] ${
                    inCart
                      ? 'border-emerald-600/45 bg-gradient-to-br from-[#ECFDF5]/95 to-[#F0FDFA]/95 hover:border-emerald-600/65 dark:bg-none dark:border-emerald-500/45 dark:bg-[#0F1815] dark:hover:border-emerald-400/65'
                      : 'border-slate-900/[0.09] bg-gradient-to-br from-white/95 to-[#F5FAFC]/95 hover:border-slate-900/20 dark:bg-none dark:border-white/[0.09] dark:bg-[#111318] dark:hover:border-white/20'
                  } ${deal.outOfStock ? 'opacity-80 dark:opacity-75' : ''}`}
                >
                  <div
                    ref={(el) => {
                      mediaRefs.current[deal.id] = el;
                    }}
                    className={`aspect-[3/2] w-full overflow-hidden border-b border-slate-900/[0.08] dark:border-white/[0.07] ${
                      deal.outOfStock ? 'grayscale-[0.65]' : ''
                    }`}
                  >
                    <DealArtwork deal={deal} />
                  </div>

                  <div className="relative z-10 p-5 flex flex-col flex-1">
                    {/* Unboxed clean metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="truncate">
                        {deal.category} <span aria-hidden="true">·</span> {deal.variant}
                      </span>
                      <span
                        className={`font-medium shrink-0 ${
                          isInStock
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {isInStock
                          ? 'In stock'
                          : deal.outOfStock
                            ? 'Out of stock'
                            : 'Unavailable'}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display font-bold text-lg tracking-[-0.015em] text-slate-900 dark:text-white leading-snug">
                      {deal.name}
                    </h2>

                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {deal.description}
                    </p>

                    <div className="mt-auto pt-5 flex items-baseline justify-between">
                      <span className="font-mono text-2xl font-semibold text-slate-950 dark:text-white tnum">
                        {deal.price !== null ? formatInr(deal.price) : '—'}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5">
                      <button
                        type="button"
                        disabled={!isInStock}
                        onClick={() => triggerAdd(deal)}
                        className={`btn-sheen flex-1 min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                          isInStock
                            ? isAdded
                              ? 'bg-emerald-500 text-white cursor-pointer'
                              : inCart
                                ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer'
                                : 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white cursor-pointer'
                            : 'bg-slate-900/[0.05] border border-slate-900/10 text-slate-400 dark:bg-white/[0.04] dark:border-white/[0.08] dark:text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added ({qtyInCart})</span>
                          </>
                        ) : inCart ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>In Cart ({qtyInCart})</span>
                          </>
                        ) : deal.outOfStock ? (
                          'Out of stock'
                        ) : (
                          'Add to Cart'
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onInspectDeal(deal)}
                        className="min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-900/15 bg-transparent hover:bg-slate-900/[0.05] text-slate-700 dark:border-white/15 dark:hover:bg-white/[0.06] dark:text-slate-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.section>
  );
};

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check } from 'lucide-react';
import { DealItem, formatInr } from '../data/catalog';
import { DealArtwork } from './DealArtwork';

interface DealModalProps {
  deal: DealItem | null;
  cartQty?: number;
  onClose: () => void;
  onAdd: (deal: DealItem) => void;
}

export const DealModal: React.FC<DealModalProps> = ({ deal, cartQty = 0, onClose, onAdd }) => {
  useEffect(() => {
    if (!deal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deal, onClose]);

  return (
    <AnimatePresence>
      {deal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="deal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md max-h-[88vh] overflow-y-auto dark-scroll rounded-2xl border border-slate-900/15 dark:border-white/15 bg-white dark:bg-[#111318] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-lg border border-slate-900/12 dark:border-white/10 bg-slate-100 dark:bg-[#171A22] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-slate-900/25 dark:hover:border-white/25 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[3/2] w-full rounded-xl overflow-hidden border border-slate-900/10 dark:border-white/10 mb-5">
              <DealArtwork deal={deal} />
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>{deal.category}</span>
              <span aria-hidden="true">·</span>
              <span>{deal.variant}</span>
            </div>

            <h2
              id="deal-modal-title"
              className="mt-1.5 font-display font-bold text-2xl tracking-[-0.02em] text-slate-900 dark:text-white"
            >
              {deal.name}
            </h2>

            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {deal.description}
            </p>

            <div className="mt-4 flex items-baseline justify-between border-t border-slate-900/10 dark:border-white/[0.08] pt-4">
              <span
                className={`text-xs font-medium ${
                  deal.price !== null
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {deal.price !== null
                  ? 'In stock'
                  : deal.outOfStock
                    ? 'Out of stock'
                    : 'Not available yet'}
              </span>
              <span className="font-mono text-2xl font-semibold text-slate-950 dark:text-white tnum">
                {deal.price !== null ? formatInr(deal.price) : '—'}
              </span>
            </div>

            <p className="mt-4 rounded-xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-slate-50 dark:bg-[#0B0C10] p-3.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Delivery starts only after your payment is verified. Check the provider’s terms for
              region and account eligibility before buying.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-900/15 dark:border-white/15 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.05] transition-colors cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
              {deal.price !== null && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAdd(deal);
                  }}
                  className={`btn-sheen flex-1 min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    cartQty > 0
                      ? 'bg-emerald-600 hover:bg-emerald-500'
                      : 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]'
                  }`}
                >
                  {cartQty > 0 ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>In Cart ({cartQty})</span>
                    </>
                  ) : (
                    'Add to Cart'
                  )}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

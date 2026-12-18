import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Heart, ShieldCheck, Send } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_SUPPORT_URL,
  TELEGRAM_SUPPORT_URL,
} from '../data/catalog';

interface CautionNoticeModalProps {
  open: boolean;
  onAcknowledge: () => void;
}

export const CautionNoticeModal: React.FC<CautionNoticeModalProps> = ({
  open,
  onAcknowledge,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onAcknowledge();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onAcknowledge]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="caution-notice-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 dark:bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-2xl border border-slate-900/12 dark:border-white/15 bg-white/95 dark:bg-[#111318] shadow-[0_32px_90px_-20px_rgba(15,23,42,0.35)] dark:shadow-2xl overflow-hidden"
          >
            {/* Top accent bar */}
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-[#2563EB] to-[#0D9488] dark:from-[#3B82F6] dark:to-[#60A5FA]"
            />

            <div className="p-6 sm:p-7">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0D9488] dark:text-[#60A5FA]">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span>Take our love</span>
                  </div>
                  <h2
                    id="caution-notice-title"
                    className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
                  >
                    Caution Notice
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-xl border border-[#2563EB]/25 dark:border-[#60A5FA]/30 bg-gradient-to-br from-[#2563EB]/12 to-[#0D9488]/12 dark:bg-none dark:bg-[#3B82F6]/15 flex items-center justify-center shrink-0 text-[#2563EB] dark:text-[#60A5FA]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>

              {/* Notice Points */}
              <ol className="mt-5 space-y-3">
                <li className="flex items-start gap-3.5 p-3.5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-50/90 dark:bg-[#0B0C10]">
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0D9488] dark:bg-none dark:bg-[#3B82F6] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      100% Genuine Deals
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Every subscription, voucher, and digital offer listed on Premium Deals is verified and genuine.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 p-3.5 rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-50/90 dark:bg-[#0B0C10]">
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0D9488] dark:bg-none dark:bg-[#3B82F6] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      Send Payment Screenshot &amp; UTR Number
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      Take a screenshot of your payment clearly showing the{' '}
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        UTR number (Transaction ID)
                      </span>{' '}
                      and send it to our{' '}
                      <a
                        href={TELEGRAM_SUPPORT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                      >
                        <Send className="w-3 h-3" />
                        <span>Telegram bot</span>
                      </a>{' '}
                      or{' '}
                      <a
                        href={INSTAGRAM_SUPPORT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#DD2A7B] dark:text-pink-400 hover:underline"
                      >
                        Instagram (@{INSTAGRAM_HANDLE})
                      </a>{' '}
                      for order verification.
                    </p>
                  </div>
                </li>
              </ol>

              {/* Acknowledge Button */}
              <button
                type="button"
                onClick={onAcknowledge}
                className="mt-6 w-full min-h-[46px] py-3 px-6 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white font-semibold text-sm tracking-wide shadow-[0_12px_28px_-8px_rgba(37,99,235,0.45)] transition-all cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                <span>Noticed</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

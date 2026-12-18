import React from 'react';
import { motion } from 'motion/react';
import { INSTAGRAM_SUPPORT_URL, TELEGRAM_SUPPORT_URL } from '../data/catalog';

export const FloatingTelegramSupport: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 right-3 sm:bottom-5 sm:right-5 z-30 flex items-center gap-2.5 sm:gap-3"
    >
      <motion.a
        href={INSTAGRAM_SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram Support"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 min-h-[42px] sm:min-h-[44px] pl-1.5 pr-3 sm:pl-2 sm:pr-3.5 py-1.5 rounded-2xl border border-slate-900/15 dark:border-white/18 bg-white/95 dark:bg-[#111318]/95 backdrop-blur-xl text-slate-900 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white hover:border-[#DD2A7B]/55 dark:hover:border-[#DD2A7B]/55 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.22)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] transition-colors whitespace-nowrap shrink-0"
      >
        <span
          aria-hidden="true"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-pink-300/40 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]"
          style={{
            background: 'linear-gradient(145deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)',
          }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="#FFFFFF" strokeWidth="2.1" />
            <circle cx="12" cy="12" r="4" stroke="#FFFFFF" strokeWidth="2.1" />
            <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
          </svg>
        </span>
        <span className="text-xs sm:text-sm font-semibold tracking-[-0.01em]">
          <span className="sm:hidden">Insta</span>
          <span className="hidden sm:inline">Insta Support</span>
        </span>
      </motion.a>

      <motion.a
        href={TELEGRAM_SUPPORT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram Support"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 min-h-[42px] sm:min-h-[44px] pl-1.5 pr-3 sm:pl-2 sm:pr-3.5 py-1.5 rounded-2xl border border-slate-900/15 dark:border-white/18 bg-white/95 dark:bg-[#111318]/95 backdrop-blur-xl text-slate-900 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white hover:border-[#0EA5E9]/55 dark:hover:border-[#38BDF8]/55 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.22)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] transition-colors whitespace-nowrap shrink-0"
      >
        <span
          aria-hidden="true"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-[#7DD3FC]/40 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
          style={{ background: 'linear-gradient(145deg, #0EA5E9 0%, #0369A1 100%)' }}
        >
          <svg viewBox="0 0 48 48" className="w-4 h-4" fill="none">
            <path
              d="M38 11 9.5 22.3c-1.3.5-1.2 2.3.1 2.7l7.1 2.2 2.7 8.4c.4 1.2 2 1.5 2.8.5l4-4.7 7.6 5.5c1.1.8 2.6.2 2.9-1.1L40 12.8c.3-1.4-1-2.3-2-1.8z"
              fill="#FFFFFF"
              fillOpacity="0.96"
            />
            <path
              d="M17.5 27.2 34 15.8l-11.2 13.4-.6 5.2"
              stroke="#0284C7"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-xs sm:text-sm font-semibold tracking-[-0.01em]">
          <span className="sm:hidden">TG</span>
          <span className="hidden sm:inline">TG Support</span>
        </span>
      </motion.a>
    </motion.div>
  );
};

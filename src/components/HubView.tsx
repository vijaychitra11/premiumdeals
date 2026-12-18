import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PolicyStrip } from './PolicyStrip';
import { ScreenId } from './Navbar';

interface HubViewProps {
  onNavigate: (screen: ScreenId) => void;
}

export const HubView: React.FC<HubViewProps> = ({ onNavigate }) => {
  const handleSpotlight = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(2rem,4.5vw,3.125rem)] leading-[1.06] tracking-[-0.03em] text-slate-900 dark:text-white [text-wrap:balance]">
            Choose your track
          </h1>
          <p className="mt-2.5 text-slate-600 dark:text-slate-400 text-base max-w-xl">
            Premium Deals. Unlimited Possibilities.
          </p>
        </div>
        <p className="hidden sm:block text-xs font-mono text-slate-500">
          Press{' '}
          <kbd className="px-1.5 py-0.5 rounded border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-slate-300 bg-white/60 dark:bg-transparent">
            ⌘K
          </kbd>{' '}
          to quick jump
        </p>
      </div>

      <PolicyStrip className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Secret Deals Portal */}
        <motion.button
          type="button"
          onClick={() => onNavigate('store')}
          onPointerMove={handleSpotlight}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="spotlight-card group relative overflow-hidden rounded-2xl border border-[#2563EB]/25 dark:border-[#3B82F6]/35 bg-gradient-to-br from-[#EFF6FF]/95 via-white/90 to-[#ECFDF5]/90 dark:from-[#131B2E] dark:via-[#111318] dark:to-[#0E1016] p-8 sm:p-10 min-h-[340px] flex flex-col justify-between text-left cursor-pointer shadow-sm dark:shadow-none"
        >
          <div className="relative z-10 flex items-start justify-between">
            <div className="w-14 h-14 rounded-2xl border border-[#2563EB]/25 dark:border-[#3B82F6]/40 bg-gradient-to-br from-[#2563EB]/15 to-[#0D9488]/15 dark:from-[#2563EB]/25 dark:to-[#1E3A8A]/20 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
              <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
                <path
                  d="M7 13.5 18 7l11 6.5-11 6.5L7 13.5z"
                  fill="#3B82F6"
                  fillOpacity="0.28"
                  stroke="#2563EB"
                  className="dark:stroke-[#93C5FD]"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 19.5 18 26l11-6.5M7 25 18 31.5 29 25"
                  stroke="#0D9488"
                  className="dark:stroke-[#60A5FA]"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <ArrowUpRight className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-slate-950 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </div>

          <div className="relative z-10 mt-12">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
              Marketplace
            </span>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-slate-900 dark:text-white">
              Secret Deals
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
              Discover exclusive digital deals and premium offers at attractive prices.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
              <span>Explore Deals</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
        </motion.button>

        {/* Money Earning Portal */}
        <motion.button
          type="button"
          onClick={() => onNavigate('earn')}
          onPointerMove={handleSpotlight}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="spotlight-card group relative overflow-hidden rounded-2xl border border-slate-900/[0.1] dark:border-white/[0.1] bg-gradient-to-br from-white/95 via-[#F4FAF8]/95 to-[#E6F7F2]/90 dark:bg-none dark:bg-[#111318] p-8 sm:p-10 min-h-[340px] flex flex-col justify-between text-left cursor-pointer hover:border-[#0D9488]/35 dark:hover:border-white/20 transition-colors shadow-sm dark:shadow-none"
        >
          <div className="relative z-10 flex items-start justify-between">
            <div className="w-14 h-14 rounded-2xl border border-[#0D9488]/30 dark:border-emerald-400/30 bg-gradient-to-br from-[#0D9488]/15 to-[#2563EB]/10 dark:from-emerald-500/20 dark:to-emerald-950/30 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
                <path
                  d="M6 26l7.5-8 5.5 4.5L29 11"
                  stroke="#0D9488"
                  className="dark:stroke-[#34D399]"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22.5 11H29v6.5"
                  stroke="#059669"
                  className="dark:stroke-[#6EE7B7]"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="13.5" cy="18" r="2" fill="#0D9488" className="dark:fill-[#A7F3D0]" />
                <circle cx="19" cy="22.5" r="2" fill="#0D9488" className="dark:fill-[#A7F3D0]" />
              </svg>
            </div>
            <ArrowUpRight className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-slate-950 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </div>

          <div className="relative z-10 mt-12">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#0D9488] dark:text-slate-400">
              Skills & Roadmaps
            </span>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-slate-900 dark:text-white">
              Money Earning
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
              Explore digital skills, cloud learning, freelancing, and legitimate ways to build
              income through your skills.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#60A5FA] transition-colors">
              <span>Explore Opportunities</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
        </motion.button>
      </div>
    </motion.section>
  );
};

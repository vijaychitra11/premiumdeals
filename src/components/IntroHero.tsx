import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DEALS } from '../data/catalog';
import { BrandMark } from './BrandMark';
import { DealArtwork } from './DealArtwork';
import { ThemeToggle, ThemeMode } from './ThemeToggle';

interface IntroHeroProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onStart: () => void;
}

const FLOATING_IDS: Array<{ id: string; x: string; y: string; delay: number; duration: number }> = [
  { id: 'sp', x: '8%', y: '18%', delay: 0.1, duration: 5.5 },
  { id: 'ga', x: '83%', y: '16%', delay: 0.35, duration: 6.2 },
  { id: 'cr', x: '10%', y: '72%', delay: 0.55, duration: 5.8 },
  { id: 'au', x: '84%', y: '70%', delay: 0.2, duration: 6.6 },
  { id: 'nf', x: '48%', y: '84%', delay: 0.45, duration: 6.0 },
];

export const IntroHero: React.FC<IntroHeroProps> = ({ theme, onToggleTheme, onStart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx * 24, y: ny * 24 });
  };

  const handleBtnMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setBtnOffset({ x, y });
  };

  const words = ['Welcome', 'to', 'My', 'World.'];

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-screen grid place-items-center px-6 pt-16 pb-24 bg-arch-grid overflow-hidden"
    >
      {/* Pointer-reactive atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out dark:hidden"
        style={{
          transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0)`,
          background:
            'radial-gradient(50% 48% at 45% 42%, rgba(37,99,235,0.14) 0%, rgba(13,148,136,0.13) 48%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out hidden dark:block"
        style={{
          transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0)`,
          background:
            'radial-gradient(48% 45% at 50% 45%, rgba(59,130,246,0.14) 0%, transparent 70%)',
        }}
      />

      {/* Orbital floating deal app icons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_IDS.map((tile) => {
          const deal = DEALS.find((d) => d.id === tile.id);
          if (!deal) return null;

          return (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 0.9,
                scale: 1,
                y: [-8, 10, -8],
                rotate: [-4, 4, -4],
              }}
              transition={{
                opacity: { duration: 0.7, delay: tile.delay },
                scale: { duration: 0.7, delay: tile.delay },
                y: { duration: tile.duration, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: tile.duration * 1.1, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{
                left: tile.x,
                top: tile.y,
                transform: `translate3d(${pointer.x * 0.35}px, ${pointer.y * 0.35}px, 0)`,
              }}
              className="hidden sm:block absolute w-14 h-14 md:w-16 md:h-16 shadow-2xl"
            >
              <DealArtwork deal={deal} compact />
            </motion.div>
          );
        })}
      </div>

      {/* Symbol theme toggle */}
      <ThemeToggle
        theme={theme}
        onToggle={onToggleTheme}
        className="absolute top-5 left-5 z-20"
      />

      {/* Skip action */}
      <button
        type="button"
        onClick={onStart}
        className="absolute top-5 right-5 z-20 min-h-[44px] px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-900/15 dark:border-white/15 rounded-lg bg-white/85 dark:bg-[#111318]/80 hover:text-slate-950 dark:hover:text-white hover:border-slate-900/30 dark:hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        Skip intro
      </button>

      {/* Center showcase */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <BrandMark className="w-24 h-24 md:w-28 md:h-28" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-display text-xs sm:text-sm font-semibold tracking-[0.28em] text-slate-600 dark:text-slate-400 mb-5"
        >
          PREMIUM{' '}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#0D9488] bg-clip-text text-transparent dark:bg-none dark:text-[#60A5FA]">
            DEALS
          </span>
        </motion.div>

        <h1 className="font-display font-bold text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-slate-900 dark:text-white [text-wrap:balance]">
          {words.map((word, idx) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.24 + idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block mr-[0.24em] last:mr-0 ${
                idx >= 2
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#0D9488] bg-clip-text text-transparent dark:bg-none dark:text-[#60A5FA]'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
        >
          Discover premium deals, exclusive digital offers, and new opportunities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9"
        >
          <motion.button
            type="button"
            onClick={onStart}
            onPointerMove={handleBtnMove}
            onPointerLeave={() => setBtnOffset({ x: 0, y: 0 })}
            animate={{ x: btnOffset.x, y: btnOffset.y }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="btn-sheen inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white font-semibold text-sm tracking-wide shadow-[0_12px_32px_-8px_rgba(37,99,235,0.45)] dark:shadow-[0_0_0_1px_rgba(96,165,250,0.45),0_12px_32px_-8px_rgba(59,130,246,0.5)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

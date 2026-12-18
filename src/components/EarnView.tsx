import React from 'react';
import { motion } from 'motion/react';
import { SKILL_GUIDES } from '../data/guides';
import { PolicyStrip } from './PolicyStrip';

export const EarnView: React.FC = () => {
  const handleSpotlight = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[clamp(2rem,4vw,2.875rem)] leading-[1.06] tracking-[-0.03em] text-slate-900 dark:text-white">
            Money Earning
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Build skills, then offer services. Nothing here is guaranteed income: results depend
            on your skills, effort and clients.
          </p>
        </div>
      </div>

      <PolicyStrip className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SKILL_GUIDES.map((guide, index) => (
          <motion.div
            key={guide.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            onPointerMove={handleSpotlight}
            className="spotlight-card rounded-2xl border border-slate-900/[0.09] dark:border-white/[0.09] bg-gradient-to-br from-white/95 to-[#F4FAF8]/95 dark:bg-none dark:bg-[#111318] p-6 sm:p-7 flex flex-col justify-between hover:border-slate-900/20 dark:hover:border-white/20 transition-colors shadow-sm dark:shadow-none"
          >
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-[#2563EB] dark:text-[#60A5FA] mb-2 tnum">
                  0{index + 1}.
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                  {guide.title}
                </h2>

                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {guide.summaryPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-[#0D9488] dark:text-[#60A5FA] mt-0.5"
                      >
                        ·
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-slate-900/[0.08] dark:border-white/[0.07] bg-slate-50/90 dark:bg-[#0B0C10] p-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {guide.policySummary}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

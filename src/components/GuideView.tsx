import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronDown, ExternalLink } from 'lucide-react';
import { SKILL_GUIDES, GuideKey } from '../data/guides';

interface GuideViewProps {
  guideKey: GuideKey;
  onBack: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ guideKey, onBack }) => {
  const guide = SKILL_GUIDES.find((g) => g.key === guideKey) || SKILL_GUIDES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[780px] mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      <div className="mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-900/15 dark:border-white/15 bg-white/75 dark:bg-transparent text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-white dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Money Earning</span>
        </button>
      </div>

      <article className="space-y-9">
        <header className="border-b border-slate-900/10 dark:border-white/[0.08] pb-7">
          <p className="text-xs font-mono text-[#2563EB] dark:text-[#60A5FA] tracking-wide mb-2.5">
            {guide.kind}
          </p>
          <h1 className="font-display font-bold text-[clamp(2rem,4.5vw,2.875rem)] leading-[1.06] tracking-[-0.03em] text-slate-900 dark:text-white [text-wrap:balance]">
            {guide.title}
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {guide.overview}
          </p>
        </header>

        <section>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
            How it works
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {guide.howItWorks.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#2563EB] dark:text-[#60A5FA] mt-1">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] p-5">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">
              Skills you need
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {guide.skillsNeeded.map((skill) => (
                <li key={skill} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#2563EB] dark:text-[#60A5FA]">
                    ·
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] p-5">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">
              Can a beginner start?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {guide.beginnerFriendly}
            </p>
          </section>
        </div>

        <section>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">
            Learning roadmap
          </h2>
          <ol className="space-y-3">
            {guide.roadmap.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-3.5 rounded-xl border border-slate-900/[0.09] dark:border-white/[0.07] bg-white/85 dark:bg-[#111318] px-4 py-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] pt-1 tnum shrink-0">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] p-5">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">
              Project ideas
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {guide.projectIdeas.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#2563EB] dark:text-[#60A5FA]">
                    ·
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] p-5">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">
              Legitimate ways to earn
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {guide.legitimateWaysToEarn.map((w) => (
                <li key={w} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400">
                    ·
                  </span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
            Common mistakes
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300">
            {guide.commonMistakes.map((m) => (
              <li key={m} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-amber-600 dark:text-amber-400 mt-0.5">
                  ·
                </span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-500/30 dark:border-amber-500/25 bg-amber-50/90 dark:bg-[#15130F] p-5 sm:p-6">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">
            Important policies
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {guide.policies.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-amber-600 dark:text-amber-400">
                  ·
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
            Official resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.resources.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <span className="truncate">{res.label}</span>
                <ExternalLink className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-slate-900/10 dark:divide-white/[0.08] rounded-2xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/85 dark:bg-[#111318] px-5">
            {guide.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-slate-900 dark:text-white cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#2563EB] dark:text-[#60A5FA]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="rounded-xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/80 dark:bg-[#111318] p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Earnings are never guaranteed. Results depend on your skills, effort and clients.
        </footer>
      </article>
    </motion.section>
  );
};

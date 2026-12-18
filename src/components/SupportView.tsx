import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_SUPPORT_URL,
  TELEGRAM_SUPPORT_URL,
} from '../data/catalog';

interface SupportViewProps {
  onBackHome: () => void;
}

export const SupportView: React.FC<SupportViewProps> = ({ onBackHome }) => {
  const [copiedHandle, setCopiedHandle] = useState(false);

  const handleSpotlight = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleCopyInsta = () => {
    navigator.clipboard?.writeText(`@${INSTAGRAM_HANDLE}`).catch(() => {});
    setCopiedHandle(true);
    window.setTimeout(() => setCopiedHandle(false), 1800);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12"
    >
      <div className="mb-5">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <div className="mb-8">
        <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
          Support Channels
        </span>
        <h1 className="mt-2 font-display font-bold text-[clamp(2rem,4vw,2.875rem)] leading-[1.06] tracking-[-0.03em] text-slate-900 dark:text-white">
          Insta &amp; Telegram Support
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Reach our official support channels directly to verify your UPI payment screenshot, share
          your UTR number, or ask about any deal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Instagram Support Card */}
        <motion.div
          onPointerMove={handleSpotlight}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="spotlight-card group relative rounded-2xl border border-[#DD2A7B]/25 dark:border-[#DD2A7B]/30 bg-gradient-to-br from-[#FFF5F8] via-white/95 to-[#F8F5FF] dark:bg-none dark:bg-[#111318] p-7 sm:p-8 flex flex-col justify-between shadow-sm dark:shadow-none hover:border-[#DD2A7B]/45 dark:hover:border-[#DD2A7B]/50 transition-colors"
        >
          <div>
            <div className="flex items-start justify-between gap-4">
              <div
                className="w-14 h-14 rounded-2xl border border-white/40 flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(221,42,123,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] shrink-0"
                style={{
                  background:
                    'linear-gradient(145deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)',
                }}
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
                </svg>
              </div>

              <span className="font-mono text-xs font-medium text-[#DD2A7B] dark:text-pink-400">
                @{INSTAGRAM_HANDLE}
              </span>
            </div>

            <div className="mt-6">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#DD2A7B] dark:text-pink-400">
                Instagram Support Page
              </span>
              <h2 className="mt-2 font-display font-bold text-2xl tracking-[-0.02em] text-slate-900 dark:text-white">
                @{INSTAGRAM_HANDLE}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Message our official Instagram handle directly for customer help, deal queries, and
                fast verification when sending your UPI screenshot &amp; UTR.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={INSTAGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen flex-1 min-w-[200px] min-h-[44px] px-5 py-2.5 rounded-xl text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_28px_-8px_rgba(221,42,123,0.45)] transition-transform hover:-translate-y-0.5 whitespace-nowrap"
              style={{
                background:
                  'linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)',
              }}
            >
              <span>Open Instagram Support</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyInsta}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.08] text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedHandle ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy ID</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Telegram Support Card */}
        <motion.div
          onPointerMove={handleSpotlight}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="spotlight-card group relative rounded-2xl border border-[#0EA5E9]/25 dark:border-[#38BDF8]/30 bg-gradient-to-br from-[#F0F9FF] via-white/95 to-[#ECFDF5] dark:bg-none dark:bg-[#111318] p-7 sm:p-8 flex flex-col justify-between shadow-sm dark:shadow-none hover:border-[#0EA5E9]/45 dark:hover:border-[#38BDF8]/50 transition-colors"
        >
          <div>
            <div className="flex items-start justify-between gap-4">
              <div
                className="w-14 h-14 rounded-2xl border border-[#7DD3FC]/40 flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(14,165,233,0.45),inset_0_1px_0_rgba(255,255,255,0.24)] shrink-0"
                style={{ background: 'linear-gradient(145deg, #0EA5E9 0%, #0369A1 100%)' }}
              >
                <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none" aria-hidden="true">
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
              </div>

              <span className="font-mono text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                @Premiummdeals_bot
              </span>
            </div>

            <div className="mt-6">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#0284C7] dark:text-[#38BDF8]">
                Telegram Support Bot
              </span>
              <h2 className="mt-2 font-display font-bold text-2xl tracking-[-0.02em] text-slate-900 dark:text-white">
                Premium Deals Bot
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Send your UPI payment screenshot and UTR number directly to our Telegram bot for
                automated tracking, quick order activation, and live assistance.
              </p>
            </div>
          </div>

          <div className="mt-7">
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] hover:from-[#0284C7] hover:to-[#0369A1] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_28px_-8px_rgba(14,165,233,0.45)] transition-transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Open Telegram Bot</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Verification Reminder */}
      <div className="mt-6 rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#111318] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-11 h-11 rounded-xl border border-[#2563EB]/25 dark:border-[#60A5FA]/30 bg-gradient-to-br from-[#2563EB]/12 to-[#0D9488]/12 dark:bg-none dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white block mb-0.5">
            Fast Order Verification Reminder
          </strong>
          100% genuine deals. After paying via UPI, always take a screenshot clearly showing your{' '}
          <strong className="text-slate-900 dark:text-white">UTR number (Transaction ID)</strong>{' '}
          and send it on Telegram (<span className="font-mono">@Premiummdeals_bot</span>) or
          Instagram (<span className="font-mono">@{INSTAGRAM_HANDLE}</span>).
        </div>
      </div>
    </motion.section>
  );
};

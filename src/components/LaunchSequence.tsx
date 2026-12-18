import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { BrandMark } from './BrandMark';

interface LaunchSequenceProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  color: string;
  phase: 'converge' | 'burst';
}

export const LaunchSequence: React.FC<LaunchSequenceProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setExiting(true);
    window.setTimeout(onComplete, 560);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const isDarkMode = document.documentElement.classList.contains('dark');
    const palette = isDarkMode
      ? ['#3B82F6', '#60A5FA', '#F4F4F5', '#93C5FD']
      : ['#2563EB', '#0D9488', '#0F172A', '#38BDF8'];
    const cx = width / 2;
    const cy = height / 2 - 28;
    const particles: Particle[] = Array.from({ length: 84 }, (_, i) => {
      const angle = (i / 84) * Math.PI * 2 + Math.random() * 0.25;
      const dist = 220 + Math.random() * Math.max(width, height) * 0.35;
      return {
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        tx: cx + Math.cos(angle) * 28,
        ty: cy + Math.sin(angle) * 28,
        size: 1.8 + Math.random() * 2.6,
        alpha: 0.75 + Math.random() * 0.25,
        color: palette[i % palette.length],
        phase: 'converge',
      };
    });

    const start = performance.now();
    let bursted = false;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      if (!bursted && elapsed >= 820) {
        bursted = true;
        particles.forEach((p, idx) => {
          p.phase = 'burst';
          const angle = (idx / particles.length) * Math.PI * 2 + Math.random() * 0.2;
          const speed = 3.5 + Math.random() * 8.5;
          p.vx = Math.cos(angle) * speed;
          p.vy = Math.sin(angle) * speed;
        });
      }

      for (const p of particles) {
        if (p.phase === 'converge') {
          p.x += (p.tx - p.x) * 0.085;
          p.y += (p.ty - p.y) * 0.085;
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.965;
          p.vy *= 0.965;
          p.alpha *= 0.972;
        }

        if (p.alpha <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!doneRef.current || elapsed < 3600) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    const autoTimer = window.setTimeout(finish, 3100);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      window.clearTimeout(autoTimer);
    };
  }, []);

  const wordmark = 'PREMIUM DEALS'.split('');

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      animate={
        exiting
          ? { clipPath: 'circle(0% at 50% 50%)', opacity: 0.9 }
          : { clipPath: 'circle(150% at 50% 50%)', opacity: 1 }
      }
      transition={{ duration: 0.55, ease: [0.7, 0, 0.3, 1] }}
      className="fixed inset-0 z-50 grid place-items-center bg-gradient-to-br from-[#E8F1FF] via-[#F3F9F9] to-[#E2F5EE] dark:bg-none dark:bg-[#090A0D] bg-arch-grid overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{
          background:
            'radial-gradient(50% 50% at 45% 45%, rgba(37,99,235,0.14) 0%, rgba(13,148,136,0.12) 48%, transparent 74%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(48% 48% at 50% 45%, rgba(59,130,246,0.16) 0%, transparent 72%)',
        }}
      />

      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full" />

      <button
        type="button"
        onClick={finish}
        className="absolute top-5 right-5 z-20 min-h-[44px] px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-900/15 dark:border-white/15 rounded-lg bg-white/85 dark:bg-[#111318]/90 hover:text-slate-950 dark:hover:text-white hover:border-slate-900/30 dark:hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        Skip
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ scale: 0.45, opacity: 0, rotate: -24 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.12 }}
          className="relative mb-6"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.5, 2.5], opacity: [0.8, 0] }}
            transition={{ duration: 0.95, delay: 0.82, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#2563EB] dark:border-[#60A5FA]"
          />
          <BrandMark className="w-24 h-24 md:w-28 md:h-28" />
        </motion.div>

        <div className="flex items-center justify-center font-display font-bold text-2xl sm:text-4xl tracking-[0.14em] text-slate-900 dark:text-white">
          {wordmark.map((char, idx) =>
            char === ' ' ? (
              <span key={idx} className="w-3 sm:w-4" />
            ) : (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.45,
                  delay: 0.92 + idx * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  idx >= 8
                    ? 'text-[#2563EB] dark:text-[#60A5FA]'
                    : 'text-slate-900 dark:text-white'
                }
              >
                {char}
              </motion.span>
            )
          )}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 tracking-wide"
        >
          Premium Deals. Unlimited Possibilities.
        </motion.p>
      </div>
    </motion.div>
  );
};

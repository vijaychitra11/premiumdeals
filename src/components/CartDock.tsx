import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatInr } from '../data/catalog';

interface CartDockProps {
  visible: boolean;
  count: number;
  total: number;
  impactTick: number;
  onOpen: () => void;
  dockIconRef: React.RefObject<HTMLDivElement | null>;
}

export const CartDock: React.FC<CartDockProps> = ({
  visible,
  count,
  total,
  impactTick,
  onOpen,
  dockIconRef,
}) => {
  const [displayTotal, setDisplayTotal] = useState(total);
  const prevTotalRef = useRef(total);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startVal = prevTotalRef.current;
    const endVal = total;
    prevTotalRef.current = total;

    if (startVal === endVal) {
      setDisplayTotal(endVal);
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / 520);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayTotal(Math.round(startVal + (endVal - startVal) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [total]);

  useEffect(() => {
    if (!impactTick) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    dockRef.current?.animate(
      [
        { transform: 'translateY(-50%) scale(1)' },
        { transform: 'translateY(calc(-50% - 6px)) scale(1.04)' },
        { transform: 'translateY(-50%) scale(1)' },
      ],
      { duration: 340, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    );

    dockIconRef.current?.animate(
      [
        { transform: 'scale(1) rotate(0deg)' },
        { transform: 'scale(1.28) rotate(-8deg)' },
        { transform: 'scale(0.94) rotate(2deg)' },
        { transform: 'scale(1) rotate(0deg)' },
      ],
      { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    );
  }, [impactTick, dockIconRef]);

  if (!visible) return null;

  return (
    <div
      ref={dockRef}
      aria-live="polite"
      className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 w-[96px] flex-col items-center gap-2 rounded-2xl border border-slate-900/12 dark:border-white/15 bg-white/90 dark:bg-[#111318]/95 backdrop-blur-xl p-3.5 shadow-[0_18px_40px_rgba(15,23,42,0.14)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
    >
      <div
        ref={dockIconRef}
        className="relative w-11 h-11 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/30 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:border-[#3B82F6]/40 flex items-center justify-center dark:text-[#60A5FA]"
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-md bg-gradient-to-r from-[#2563EB] to-[#0D9488] dark:bg-none dark:bg-[#3B82F6] text-white font-mono text-[11px] font-semibold flex items-center justify-center tnum">
          {count}
        </span>
      </div>

      <div className="font-mono text-xs font-semibold text-slate-900 dark:text-white tnum">
        {formatInr(displayTotal)}
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="w-full py-1.5 px-2 rounded-lg border border-slate-900/15 bg-slate-900/[0.04] hover:bg-slate-900/[0.08] text-slate-800 dark:border-white/15 dark:bg-white/[0.04] dark:hover:bg-white/[0.1] text-xs font-medium dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
      >
        View Cart
      </button>
    </div>
  );
};

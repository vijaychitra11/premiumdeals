import React from 'react';

export const PolicyStrip: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`}
      role="note"
      aria-label="Store policies"
    >
      <div className="rounded-xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/80 dark:bg-[#111318] backdrop-blur-sm px-5 py-3.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <strong className="font-semibold text-slate-900 dark:text-white">No refunds.</strong>{' '}
        Once you have paid, the money can’t be paid back.
      </div>
      <div className="rounded-xl border border-slate-900/[0.09] dark:border-white/[0.08] bg-white/80 dark:bg-[#111318] backdrop-blur-sm px-5 py-3.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <strong className="font-semibold text-slate-900 dark:text-white">No time wasters.</strong>{' '}
        Anyone who wastes our time is blocked from our connections straight away.
      </div>
    </div>
  );
};

import React, { useId } from 'react';

interface BrandMarkProps {
  className?: string;
  animate?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-10 h-10',
  animate = true,
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A2030" />
          <stop offset="100%" stopColor="#0D0F15" />
        </linearGradient>
        <linearGradient id={`${uid}-stroke`} x1="22" y1="22" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="14" y1="14" x2="66" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="50%" stopColor="rgba(59,130,246,0.35)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
        </linearGradient>
      </defs>

      {/* Precision orbital calibration ring */}
      <circle
        cx="40"
        cy="40"
        r="37"
        stroke="rgba(148,163,184,0.18)"
        strokeWidth="1"
        strokeDasharray="3 6"
        className={animate ? 'origin-center animate-[spin_28s_linear_infinite]' : ''}
      />

      {/* Beveled squircle app icon shell */}
      <rect
        x="14"
        y="14"
        width="52"
        height="52"
        rx="15"
        fill={`url(#${uid}-bg)`}
        stroke={`url(#${uid}-rim)`}
        strokeWidth="1.5"
      />

      {/* Inner glass highlight */}
      <rect
        x="16"
        y="16"
        width="48"
        height="48"
        rx="13"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="1"
      />

      {/* Sculpted geometric P monogram */}
      <path
        d="M30 52V28h11.5a8.5 8.5 0 0 1 0 17H30"
        stroke={`url(#${uid}-stroke)`}
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Precision node accent */}
      <circle cx="52" cy="27" r="2.8" fill="#F8FAFC" />
      <circle cx="52" cy="27" r="5.2" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  );
};

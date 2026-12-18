import React, { useId } from 'react';
import { DealItem } from '../data/catalog';

interface DealArtworkProps {
  deal: DealItem;
  className?: string;
  compact?: boolean;
}

interface ThemeMeta {
  stageBg: string;
  glow: string;
  tileBg: string;
  tileBorder: string;
  label: string;
}

const DEAL_THEME: Record<string, ThemeMeta> = {
  sp: {
    stageBg: '#0B1310',
    glow: 'rgba(29, 185, 84, 0.24)',
    tileBg: 'linear-gradient(145deg, #1ED760 0%, #159A43 100%)',
    tileBorder: 'rgba(134, 239, 172, 0.4)',
    label: 'Spotify',
  },
  ga: {
    stageBg: '#160B0D',
    glow: 'rgba(231, 44, 48, 0.26)',
    tileBg: 'linear-gradient(145deg, #F43F5E 0%, #C81E23 100%)',
    tileBorder: 'rgba(253, 164, 175, 0.38)',
    label: 'Gaana Plus',
  },
  cr: {
    stageBg: '#160E09',
    glow: 'rgba(244, 117, 33, 0.26)',
    tileBg: 'linear-gradient(145deg, #FF8A3D 0%, #E05A0B 100%)',
    tileBorder: 'rgba(253, 186, 116, 0.42)',
    label: 'Crunchyroll',
  },
  nf: {
    stageBg: '#13090B',
    glow: 'rgba(229, 9, 20, 0.26)',
    tileBg: 'linear-gradient(145deg, #1D1E26 0%, #0C0D12 100%)',
    tileBorder: 'rgba(248, 113, 113, 0.32)',
    label: 'Netflix 4K',
  },
  au: {
    stageBg: '#15100A',
    glow: 'rgba(247, 153, 28, 0.24)',
    tileBg: 'linear-gradient(145deg, #1F222C 0%, #111319 100%)',
    tileBorder: 'rgba(251, 191, 36, 0.34)',
    label: 'Audible',
  },
  lk: {
    stageBg: '#14120B',
    glow: 'rgba(234, 179, 8, 0.22)',
    tileBg: 'linear-gradient(145deg, #1E1C16 0%, #0F0E0B 100%)',
    tileBorder: 'rgba(250, 204, 21, 0.36)',
    label: 'Lenskart Gold',
  },
  rf: {
    stageBg: '#0C121E',
    glow: 'rgba(59, 130, 246, 0.25)',
    tileBg: 'linear-gradient(145deg, #2563EB 0%, #1E3A8A 100%)',
    tileBorder: 'rgba(147, 197, 253, 0.4)',
    label: 'Seller Playbook',
  },
  tg: {
    stageBg: '#0B1320',
    glow: 'rgba(56, 189, 248, 0.24)',
    tileBg: 'linear-gradient(145deg, #0EA5E9 0%, #0369A1 100%)',
    tileBorder: 'rgba(125, 211, 252, 0.4)',
    label: '500+ Channels',
  },
  cg: {
    stageBg: '#0B1815',
    glow: 'rgba(16, 163, 127, 0.22)',
    tileBg: 'linear-gradient(145deg, #10A37F 0%, #0A6E56 100%)',
    tileBorder: 'rgba(110, 231, 183, 0.38)',
    label: 'ChatGPT',
  },
  gg: {
    stageBg: '#0D1322',
    glow: 'rgba(96, 165, 250, 0.26)',
    tileBg: 'linear-gradient(145deg, #1B2541 0%, #0F1526 100%)',
    tileBorder: 'rgba(147, 197, 253, 0.38)',
    label: 'Gemini Pro',
  },
  sl: {
    stageBg: '#110E1F',
    glow: 'rgba(139, 92, 246, 0.28)',
    tileBg: 'linear-gradient(145deg, #1F1838 0%, #0E0B1A 100%)',
    tileBorder: 'rgba(167, 139, 250, 0.4)',
    label: 'SonyLIV',
  },
  pv: {
    stageBg: '#151109',
    glow: 'rgba(234, 179, 8, 0.26)',
    tileBg: 'linear-gradient(145deg, #241D0E 0%, #110E08 100%)',
    tileBorder: 'rgba(250, 204, 21, 0.42)',
    label: 'PVR Tickets',
  },
  pg: {
    stageBg: '#16110A',
    glow: 'rgba(245, 158, 11, 0.26)',
    tileBg: 'linear-gradient(145deg, #261C0E 0%, #120D07 100%)',
    tileBorder: 'rgba(251, 191, 36, 0.42)',
    label: 'PVR Gift Card',
  },
  gp: {
    stageBg: '#0C1416',
    glow: 'rgba(52, 168, 83, 0.24)',
    tileBg: 'linear-gradient(145deg, #161D24 0%, #0D1116 100%)',
    tileBorder: 'rgba(103, 232, 249, 0.36)',
    label: 'Google Play',
  },
  bl: {
    stageBg: '#161408',
    glow: 'rgba(248, 203, 70, 0.28)',
    tileBg: 'linear-gradient(145deg, #FACC15 0%, #EAB308 100%)',
    tileBorder: 'rgba(254, 240, 138, 0.55)',
    label: 'Blinkit',
  },
  dm: {
    stageBg: '#0B121E',
    glow: 'rgba(0, 100, 145, 0.28)',
    tileBg: 'linear-gradient(145deg, #132238 0%, #0B1320 100%)',
    tileBorder: 'rgba(96, 165, 250, 0.38)',
    label: "Domino's",
  },
  sw: {
    stageBg: '#190F07',
    glow: 'rgba(252, 128, 25, 0.3)',
    tileBg: 'linear-gradient(145deg, #FF9233 0%, #EA6A08 100%)',
    tileBorder: 'rgba(253, 186, 116, 0.5)',
    label: 'Swiggy JSON',
  },
  tn: {
    stageBg: '#160D1E',
    glow: 'rgba(236, 72, 153, 0.28)',
    tileBg: 'linear-gradient(145deg, #EC4899 0%, #9333EA 100%)',
    tileBorder: 'rgba(249, 168, 212, 0.45)',
    label: 'Toing JSON',
  },
};

function renderVectorGlyph(id: string, uid: string): React.ReactNode {
  switch (id) {
    case 'sp':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M11 18.5c8.5-2.6 18.8-2.2 26.5 2.1"
            stroke="#062210"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M13.5 25.5c7-2 15.2-1.7 21.5 1.8"
            stroke="#062210"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M16 32c5.3-1.4 11.4-1.2 16.4 1.4"
            stroke="#062210"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ga':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M30 14H20.5a6.5 6.5 0 0 0-6.3 5l-1.5 6.5A5.5 5.5 0 0 0 18.1 32H28l-1.2 5.2a2.6 2.6 0 0 1-2.5 2H15"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30 14l-2 18"
            stroke="#FFFFFF"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <circle cx="34.5" cy="14" r="2.2" fill="#FFE4E6" />
        </svg>
      );

    case 'cr':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="13.5" fill="#FFFFFF" />
          <circle cx="25.5" cy="24" r="9.5" fill="#EA580C" />
          <circle cx="27.2" cy="23.2" r="7.4" fill="#FFFFFF" />
          <circle cx="30.8" cy="21" r="3.4" fill="#EA580C" />
        </svg>
      );

    case 'nf':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path d="M14 38V10h6v28h-6z" fill="#B91C1C" />
          <path d="M28 38V10h6v28h-6z" fill="#B91C1C" />
          <path d="M14 10h6l14 28h-6L14 10z" fill="#EF4444" />
        </svg>
      );

    case 'au':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M10 27l14 8 14-8"
            stroke="#F59E0B"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 21.5a15 15 0 0 1 22 0"
            stroke="#FBBF24"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M17.5 25a9 9 0 0 1 13 0"
            stroke="#F59E0B"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'lk':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-gold`} x1="8" y1="16" x2="40" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <path
            d="M8 21h4.5a6.5 6.5 0 0 1 6.5 6.5v0a6.5 6.5 0 0 1-6.5 6.5h-1A5.5 5.5 0 0 1 6 28.5V23a2 2 0 0 1 2-2z"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3"
          />
          <path
            d="M40 21h-4.5a6.5 6.5 0 0 0-6.5 6.5v0a6.5 6.5 0 0 0 6.5 6.5h1a5.5 5.5 0 0 0 5.5-5.5V23a2 2 0 0 0-2-2z"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="3"
          />
          <path d="M19 25.5c2-2 8-2 10 0" stroke={`url(#${uid}-gold)`} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'rf':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M15 16h18l4 6v14a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V22l4-6z"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M11 22h26M24 16v6" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M18.5 30.5a6 6 0 0 1 9.8-2.3l1.7 1.8"
            stroke="#93C5FD"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path d="M30 25.5V30h-4.5" stroke="#93C5FD" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'tg':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M38 11 9.5 22.3c-1.3.5-1.2 2.3.1 2.7l7.1 2.2 2.7 8.4c.4 1.2 2 1.5 2.8.5l4-4.7 7.6 5.5c1.1.8 2.6.2 2.9-1.1L40 12.8c.3-1.4-1-2.3-2-1.8z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          <path d="M17.5 27.2 34 15.8l-11.2 13.4-.6 5.2" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'cg':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <g stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="20" y="9.5" width="8" height="17" rx="4" />
            <rect x="20" y="9.5" width="8" height="17" rx="4" transform="rotate(60 24 24)" />
            <rect x="20" y="9.5" width="8" height="17" rx="4" transform="rotate(120 24 24)" />
            <rect x="20" y="9.5" width="8" height="17" rx="4" transform="rotate(180 24 24)" />
            <rect x="20" y="9.5" width="8" height="17" rx="4" transform="rotate(240 24 24)" />
            <rect x="20" y="9.5" width="8" height="17" rx="4" transform="rotate(300 24 24)" />
          </g>
          <circle cx="24" cy="24" r="4.2" fill="#0D8A6B" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'sl':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-liv`} x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="45%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path
            d="M14 11.5c0-1.6 1.8-2.6 3.2-1.8l19.5 11.5c1.4.8 1.4 2.8 0 3.6L17.2 36.3c-1.4.8-3.2-.2-3.2-1.8V11.5z"
            fill={`url(#${uid}-liv)`}
          />
          <path
            d="M19.5 19.5v9l8.5-4.5-8.5-4.5z"
            fill="#0E0B1A"
            fillOpacity="0.9"
          />
        </svg>
      );

    case 'pv':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-pv`} x1="8" y1="12" x2="40" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <path
            d="M10 15h28a2 2 0 0 1 2 2v4a3 3 0 0 0 0 6v4a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-4a3 3 0 0 0 0-6v-4a2 2 0 0 1 2-2z"
            stroke={`url(#${uid}-pv)`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M18 20v8M18 20h4a2 2 0 0 1 0 4h-4" stroke={`url(#${uid}-pv)`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 20l2.5 8L32 20" stroke={`url(#${uid}-pv)`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pg':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-pg`} x1="8" y1="12" x2="40" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect
            x="9"
            y="14"
            width="30"
            height="20"
            rx="3.5"
            stroke={`url(#${uid}-pg)`}
            strokeWidth="2.8"
          />
          <path d="M9 21h30M21 14v20" stroke={`url(#${uid}-pg)`} strokeWidth="2.4" />
          <path
            d="M21 14c-2.2-3.2-6-3-6 0h6zm0 0c2.2-3.2 6-3 6 0h-6z"
            stroke={`url(#${uid}-pg)`}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'gp':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path d="M12.5 9.2c-.6.6-1 1.6-1 2.8v24c0 1.2.4 2.2 1 2.8l.2.1 13.5-13.5v-.3L12.7 9.1l-.2.1z" fill="#32BBFF" />
          <path d="M30.7 29.8 26.2 25.3v-.3l4.5-4.5.1.1 5.3 3c1.5.9 1.5 2.3 0 3.2l-5.3 3-.1 0z" fill="#FFBC00" />
          <path d="M30.8 29.8 26.2 25.2 12.5 38.9c.5.5 1.3.6 2.3 0l16-9.1z" fill="#FF3A44" />
          <path d="M30.8 18.2 14.8 9.1c-1-.6-1.8-.5-2.3 0l13.7 13.7 4.6-4.6z" fill="#00F076" />
        </svg>
      );

    case 'bl':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M27.5 8 14 25.5h9.5L20.5 40 34 22.5h-9.5L27.5 8z"
            fill="#141414"
            stroke="#141414"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="34.5" cy="13.5" r="3" fill="#16A34A" />
        </svg>
      );

    case 'dm':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <g transform="rotate(-45 24 24)">
            <path d="M16 10h16a2 2 0 0 1 2 2v12H14V12a2 2 0 0 1 2-2z" fill="#E31837" />
            <path d="M14 24h20v12a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V24z" fill="#006491" />
            <circle cx="24" cy="17" r="2.6" fill="#FFFFFF" />
            <circle cx="19.5" cy="28.5" r="2.3" fill="#FFFFFF" />
            <circle cx="28.5" cy="33.5" r="2.3" fill="#FFFFFF" />
          </g>
        </svg>
      );

    case 'sw':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path
            d="M24 7c-7.7 0-13.5 5.8-13.5 13.3 0 9.4 13.5 20.7 13.5 20.7s13.5-11.3 13.5-20.7C37.5 12.8 31.7 7 24 7z"
            fill="#FFFFFF"
          />
          <path
            d="M28.2 15.8c0-1.4-1.7-2.4-4.2-2.4-2.5 0-4.3 1.1-4.3 2.8 0 1.8 1.9 2.4 4.5 2.9 2.6.5 4.4 1.3 4.4 3.4 0 2.1-2 3.3-4.6 3.3-2.6 0-4.5-1-4.7-2.7"
            stroke="#EA6A08"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'tn':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path
            d="M15 15.5c-2.5 0-4 1.5-4 4v2.5c0 1.2-.8 2-2 2 1.2 0 2 .8 2 2v2.5c0 2.5 1.5 4 4 4"
            stroke="#FBCFE8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33 15.5c2.5 0 4 1.5 4 4v2.5c0 1.2.8 2 2 2-1.2 0-2 .8-2 2v2.5c0 2.5-1.5 4-4 4"
            stroke="#FBCFE8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 17.5h11M24 17.5v14"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cx="29.5" cy="30.5" r="2.2" fill="#FDE047" />
        </svg>
      );

    case 'gg':
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-gem`} x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="50%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path
            d="M24 8c1.4 9.5 6.5 14.6 16 16-9.5 1.4-14.6 6.5-16 16-1.4-9.5-6.5-14.6-16-16 9.5-1.4 14.6-6.5 16-16z"
            fill={`url(#${uid}-gem)`}
          />
          <circle cx="35.5" cy="12.5" r="2" fill="#E0F2FE" />
        </svg>
      );
  }
}

export const DealArtwork: React.FC<DealArtworkProps> = ({
  deal,
  className = '',
  compact = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const theme = DEAL_THEME[deal.id] || DEAL_THEME.rf;

  if (compact) {
    return (
      <div
        data-deal-icon="true"
        className={`w-full h-full flex items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ${className}`}
        style={{
          background: theme.tileBg,
          borderColor: theme.tileBorder,
        }}
      >
        <div className="w-[62%] h-[62%] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">
          {renderVectorGlyph(deal.id, uid)}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
      style={{ backgroundColor: theme.stageBg }}
    >
      {/* Atmospheric radial brand studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-100 opacity-85"
        style={{
          backgroundImage: `radial-gradient(68% 68% at 50% 45%, ${theme.glow} 0%, transparent 72%)`,
        }}
      />

      {/* Precision subtle grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Studio Squircle App Icon */}
      <div className="relative z-10 flex flex-col items-center gap-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-0.5">
        <div
          data-deal-icon="true"
          className="w-16 h-16 rounded-[18px] border flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.22)]"
          style={{
            background: theme.tileBg,
            borderColor: theme.tileBorder,
          }}
        >
          {renderVectorGlyph(deal.id, uid)}
        </div>

        <span className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-slate-300/90">
          {theme.label}
        </span>
      </div>
    </div>
  );
};

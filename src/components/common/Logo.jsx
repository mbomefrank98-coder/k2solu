import Link from 'next/link';
import { useId } from 'react';
import { BRAND } from '@/lib/brandMark';

// Same geometry as lib/brandMark.js — keep both in sync.
export function LogoMark({ size = 36, className = '', bare = true }) {
  const id = useId().replace(/:/g, '');
  const { bg, surface, rose, crimson, ruby, deep, white } = BRAND;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={rose} />
          <stop offset="0.5" stopColor={crimson} />
          <stop offset="1" stopColor={ruby} />
        </linearGradient>
        <radialGradient id={`${id}-bg`} cx="0.3" cy="0.2" r="0.9">
          <stop offset="0" stopColor={surface} />
          <stop offset="1" stopColor={bg} />
        </radialGradient>
        <radialGradient id={`${id}-glow-fill`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={crimson} stopOpacity="0.35" />
          <stop offset="1" stopColor={deep} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {!bare && <rect width="200" height="200" rx="44" fill={`url(#${id}-bg)`} />}
      <circle cx="100" cy="100" r="84" fill={`url(#${id}-glow-fill)`} />
      <polygon
        points="100,16 173,58 173,142 100,184 27,142 27,58"
        fill={bg}
        fillOpacity="0.85"
        stroke={`url(#${id}-grad)`}
        strokeWidth="8"
        strokeLinejoin="round"
        filter={`url(#${id}-glow)`}
      />
      <polygon
        points="100,30 161,65 161,135 100,170 39,135 39,65"
        stroke={rose}
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M72 62 H89 V94 L121 62 H143 L107 98 L146 138 H122 L89 104 V138 H72 Z" fill={white} />
      <path d="M121 62 H143 L107 98 L96 87 Z" fill={`url(#${id}-grad)`} />
    </svg>
  );
}

export default function Logo({ size = 40, showDomain = true, href = '/', className = '' }) {
  return (
    <Link href={href} className={`flex items-center gap-3 group w-fit ${className}`} aria-label="K2SolutionStore home">
      <LogoMark size={size} className="shrink-0 transition-transform duration-500 ease-out group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-tight text-bone" style={{ fontSize: size * 0.48 }}>
          K2<span className="gradient-text">Solution</span>Store
        </span>
        {showDomain && (
          <span className="font-mono text-[9px] tracking-[0.28em] uppercase text-bone-faint mt-1.5">
            k2solutionstore.com
          </span>
        )}
      </span>
    </Link>
  );
}

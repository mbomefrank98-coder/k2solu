// K2SolutionStore brand mark — crimson geometric crest "K"
// Shared between the favicon, apple icon, static logo assets and the React <LogoMark />.

export const BRAND = {
  bg: '#121114',
  surface: '#1c1820',
  rose: '#fb7185',
  crimson: '#e11d48',
  ruby: '#9f1239',
  deep: '#4c0519',
  white: '#ffffff',
};

export function brandMarkSvg(size, { bare = false, id = 'k2ss' } = {}) {
  const { bg, surface, rose, crimson, ruby, deep, white } = BRAND;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" fill="none">
  <defs>
    <linearGradient id="${id}-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${rose}"/>
      <stop offset="0.5" stop-color="${crimson}"/>
      <stop offset="1" stop-color="${ruby}"/>
    </linearGradient>
    <radialGradient id="${id}-bg" cx="0.3" cy="0.2" r="0.9">
      <stop offset="0" stop-color="${surface}"/>
      <stop offset="1" stop-color="${bg}"/>
    </radialGradient>
    <radialGradient id="${id}-glow-fill" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${crimson}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${deep}" stop-opacity="0"/>
    </radialGradient>
    <filter id="${id}-glow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  ${bare ? '' : `<rect width="200" height="200" rx="44" fill="url(#${id}-bg)"/>`}
  <circle cx="100" cy="100" r="84" fill="url(#${id}-glow-fill)"/>
  <polygon points="100,16 173,58 173,142 100,184 27,142 27,58" fill="${bg}" fill-opacity="0.85" stroke="url(#${id}-grad)" stroke-width="8" stroke-linejoin="round" filter="url(#${id}-glow)"/>
  <polygon points="100,30 161,65 161,135 100,170 39,135 39,65" stroke="${rose}" stroke-opacity="0.22" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M72 62 H89 V94 L121 62 H143 L107 98 L146 138 H122 L89 104 V138 H72 Z" fill="${white}"/>
  <path d="M121 62 H143 L107 98 L96 87 Z" fill="url(#${id}-grad)"/>
</svg>`;
}

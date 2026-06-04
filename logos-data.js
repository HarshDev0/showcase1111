/* ════════════════════════════════════════════════
   DFYN STUDIO · ADDITIONAL LOGO CONCEPTS (Extra Cards)
   Injected by main.js into the grids
   ════════════════════════════════════════════════ */

// Extra logo data injected dynamically for 30+ total count
const extraLogos = [

  // ── EXTRA PRIMARY LOGOS ──
  {
    id: 'P13', name: 'Crown Mark', type: 'Primary', bg: 'dark',
    svg: `<svg viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="16,80 16,30 35,52 45,20 55,52 74,30 74,80" stroke="#C8FF00" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      <line x1="16" y1="80" x2="74" y2="80" stroke="#C8FF00" stroke-width="2.5"/>
      <text x="92" y="65" font-family="'Syne', sans-serif" font-weight="700" font-size="42" fill="white" letter-spacing="-2">DFYN</text>
    </svg>`
  },
  {
    id: 'P14', name: 'Wave Slash', type: 'Primary', bg: 'light',
    svg: `<svg viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 65 Q28 35 40 65 Q52 95 64 65 Q76 35 80 50" stroke="#0D0D0D" stroke-width="3" fill="none" stroke-linecap="round"/>
      <line x1="16" y1="82" x2="80" y2="82" stroke="#0D0D0D" stroke-width="1.5" opacity="0.3"/>
      <text x="95" y="65" font-family="'Syne', sans-serif" font-weight="700" font-size="40" fill="#0D0D0D" letter-spacing="-1">DFYN</text>
      <text x="96" y="80" font-family="'Space Grotesk', sans-serif" font-weight="300" font-size="9" fill="#0D0D0D" letter-spacing="5" opacity="0.5">STUDIO</text>
    </svg>`
  },
  {
    id: 'P15', name: 'Bracket Mark', type: 'Primary', bg: 'dark',
    svg: `<svg viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 18 L16 18 L16 82 L28 82" stroke="#7B61FF" stroke-width="2.5" fill="none" stroke-linecap="square"/>
      <path d="M58 18 L70 18 L70 82 L58 82" stroke="#7B61FF" stroke-width="2.5" fill="none" stroke-linecap="square"/>
      <text x="20" y="67" font-family="'Syne', sans-serif" font-weight="700" font-size="38" fill="white" letter-spacing="-1">D</text>
      <text x="90" y="65" font-family="'Space Grotesk', sans-serif" font-weight="600" font-size="36" fill="white" letter-spacing="3">DFYN</text>
    </svg>`
  },
  {
    id: 'P16', name: 'Slash Power', type: 'Primary', bg: 'accent',
    svg: `<svg viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="15" x2="30" y2="85" stroke="#0D0D0D" stroke-width="5" stroke-linecap="round"/>
      <line x1="68" y1="15" x2="48" y2="85" stroke="#0D0D0D" stroke-width="5" stroke-linecap="round" opacity="0.4"/>
      <text x="86" y="67" font-family="'Syne', sans-serif" font-weight="800" font-size="44" fill="#0D0D0D" letter-spacing="-2">DFYN</text>
    </svg>`
  },
  {
    id: 'P17', name: 'Geo Crosshair', type: 'Primary', bg: 'dark',
    svg: `<svg viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="20" width="60" height="60" rx="0" fill="none" stroke="#00D4FF" stroke-width="1.5"/>
      <line x1="16" y1="50" x2="76" y2="50" stroke="#00D4FF" stroke-width="1" opacity="0.5"/>
      <line x1="46" y1="20" x2="46" y2="80" stroke="#00D4FF" stroke-width="1" opacity="0.5"/>
      <circle cx="46" cy="50" r="8" fill="none" stroke="#00D4FF" stroke-width="2"/>
      <circle cx="46" cy="50" r="2" fill="#00D4FF"/>
      <text x="92" y="65" font-family="'Syne', sans-serif" font-weight="700" font-size="42" fill="white" letter-spacing="-2">DFYN</text>
    </svg>`
  },
  {
    id: 'P18', name: 'Circuit Path', type: 'Primary', bg: 'dark',
    svg: `<svg viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 70 L16 50 L30 50 L30 30 L50 30 L50 50 L64 50 L64 70" stroke="#FF6B35" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="16" cy="70" r="3" fill="#FF6B35"/>
      <circle cx="64" cy="70" r="3" fill="#FF6B35"/>
      <circle cx="30" cy="50" r="3" fill="#FF6B35"/>
      <circle cx="50" cy="50" r="3" fill="#FF6B35"/>
      <text x="85" y="65" font-family="'Syne', sans-serif" font-weight="700" font-size="40" fill="white" letter-spacing="-1">DFYN</text>
    </svg>`
  },

  // ── EXTRA SECONDARY LOGOS ──
  {
    id: 'S13', name: 'Diamond Badge', type: 'Secondary', bg: 'dark',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,10 108,60 60,110 12,60" stroke="#C8FF00" stroke-width="2.5" fill="none"/>
      <polygon points="60,28 90,60 60,92 30,60" fill="#C8FF00" opacity="0.1"/>
      <text x="30" y="73" font-family="'Syne', sans-serif" font-weight="700" font-size="38" fill="white">D</text>
    </svg>`
  },
  {
    id: 'S14', name: 'Round Stamp', type: 'Secondary', bg: 'light',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="52" fill="none" stroke="#0D0D0D" stroke-width="2.5"/>
      <circle cx="60" cy="60" r="44" fill="none" stroke="#0D0D0D" stroke-width="1" opacity="0.3"/>
      <text x="16" y="74" font-family="'Syne', sans-serif" font-weight="800" font-size="50" fill="#0D0D0D" letter-spacing="-3">DF</text>
      <text x="22" y="102" font-family="'Space Grotesk', sans-serif" font-weight="400" font-size="8" fill="#0D0D0D" letter-spacing="4" opacity="0.55">GAME · STUDIO</text>
    </svg>`
  },
  {
    id: 'S15', name: 'Pixel Grid', type: 'Secondary', bg: 'dark',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="20" height="20" fill="#7B61FF"/>
      <rect x="44" y="20" width="20" height="20" fill="#7B61FF" opacity="0.5"/>
      <rect x="68" y="20" width="20" height="20" fill="#7B61FF" opacity="0.2"/>
      <rect x="20" y="44" width="20" height="20" fill="#7B61FF" opacity="0.5"/>
      <rect x="44" y="44" width="20" height="20" fill="#7B61FF"/>
      <rect x="68" y="44" width="20" height="20" fill="#7B61FF" opacity="0.7"/>
      <rect x="20" y="68" width="20" height="20" fill="#7B61FF" opacity="0.2"/>
      <rect x="44" y="68" width="20" height="20" fill="#7B61FF" opacity="0.6"/>
      <rect x="68" y="68" width="20" height="20" fill="#7B61FF"/>
      <text x="20" y="110" font-family="'Syne', sans-serif" font-weight="700" font-size="16" fill="white" letter-spacing="3">DFYN</text>
    </svg>`
  },
  {
    id: 'S16', name: 'Arc Brand', type: 'Secondary', bg: 'accent',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 90 A52 52 0 0 1 100 90" stroke="#0D0D0D" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="15" y="78" font-family="'Syne', sans-serif" font-weight="800" font-size="56" fill="#0D0D0D" letter-spacing="-4">DF</text>
    </svg>`
  },
  {
    id: 'S17', name: 'Slash Duo', type: 'Secondary', bg: 'dark',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="20" x2="30" y2="100" stroke="white" stroke-width="5" stroke-linecap="round"/>
      <line x1="72" y1="20" x2="52" y2="100" stroke="#C8FF00" stroke-width="5" stroke-linecap="round"/>
      <text x="16" y="110" font-family="'Space Grotesk', sans-serif" font-weight="300" font-size="9" fill="white" letter-spacing="5" opacity="0.4">DFYN</text>
    </svg>`
  },
  {
    id: 'S18', name: 'Layered D', type: 'Secondary', bg: 'gradient',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="5" y="105" font-family="'Syne', sans-serif" font-weight="800" font-size="110" fill="none" stroke="white" stroke-width="1.5" opacity="0.2">D</text>
      <text x="14" y="97" font-family="'Syne', sans-serif" font-weight="800" font-size="90" fill="white">D</text>
    </svg>`
  },

  // ── EXTRA MARKS ──
  {
    id: 'M07', name: 'Eye of D', type: 'Mark', bg: 'dark',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="60" rx="48" ry="28" stroke="#C8FF00" stroke-width="2" fill="none"/>
      <circle cx="60" cy="60" r="12" fill="#C8FF00" opacity="0.15"/>
      <circle cx="60" cy="60" r="6" fill="#C8FF00"/>
      <line x1="12" y1="60" x2="108" y2="60" stroke="#C8FF00" stroke-width="1" opacity="0.25"/>
    </svg>`
  },
  {
    id: 'M08', name: 'Flame Mark', type: 'Mark', bg: 'dark',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 10 C80 30 90 50 80 65 C90 55 92 70 80 80 C85 68 75 58 65 70 C60 90 40 95 35 78 C25 90 28 105 40 110 C20 100 15 78 25 60 C35 80 42 65 38 48 C48 58 52 42 48 28 C55 40 58 30 60 10Z" fill="#FF6B35" opacity="0.9"/>
      <path d="M60 40 C68 52 72 64 65 74 C60 82 50 82 46 74 C50 82 58 78 62 68 C58 72 52 68 55 58 C58 64 62 58 60 40Z" fill="white" opacity="0.25"/>
    </svg>`
  },
  {
    id: 'M09', name: 'Portal Ring', type: 'Mark', bg: 'gradient',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="50" stroke="white" stroke-width="1" fill="none" opacity="0.2"/>
      <circle cx="60" cy="60" r="42" stroke="white" stroke-width="3" fill="none" opacity="0.7"/>
      <circle cx="60" cy="60" r="32" stroke="white" stroke-width="1" fill="none" opacity="0.3"/>
      <circle cx="60" cy="60" r="20" fill="white" opacity="0.15"/>
      <circle cx="60" cy="60" r="8" fill="white"/>
    </svg>`
  },
  {
    id: 'M10', name: 'Fragment', type: 'Mark', bg: 'dark',
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,15 95,55 78,105 42,105 25,55" fill="none" stroke="#7B61FF" stroke-width="2"/>
      <polygon points="60,32 82,62 70,90 50,90 38,62" fill="#7B61FF" opacity="0.15"/>
      <line x1="60" y1="15" x2="60" y2="105" stroke="#7B61FF" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.4"/>
    </svg>`
  },

  // ── EXTRA WORDMARKS ──
  {
    id: 'W07', name: 'Neon Glow Wordmark', type: 'Primary', bg: 'dark',
    svg: `<svg viewBox="0 0 520 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <text x="10" y="78" font-family="'Syne', sans-serif" font-weight="800" font-size="80" fill="#C8FF00" letter-spacing="-4" filter="url(#glow)" opacity="0.25">DFYN</text>
      <text x="10" y="78" font-family="'Syne', sans-serif" font-weight="800" font-size="80" fill="#C8FF00" letter-spacing="-4">DFYN</text>
    </svg>`
  },
  {
    id: 'W08', name: 'Stencil Cut Wordmark', type: 'Primary', bg: 'light',
    svg: `<svg viewBox="0 0 520 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="10" width="370" height="82" rx="4" fill="#0D0D0D"/>
      <text x="18" y="76" font-family="'Syne', sans-serif" font-weight="800" font-size="76" fill="#F5F5F0" letter-spacing="-3">DFYN</text>
    </svg>`
  },
]

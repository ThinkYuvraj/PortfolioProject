import React from 'react';

/**
 * Embossed dot-matrix monogram emblem used on the Passport Cover & Back Cover
 * Inspired by the staggered silver-foil dot matrix mark on the Builder Passport.
 */
export const DotMatrixEmblem: React.FC<{
  variant?: 'cover' | 'back' | 'dark-card';
  className?: string;
}> = ({ variant = 'cover', className = '' }) => {
  // 18x14 matrix forming a stylized stacked "Y / S" builder mark
  const rows = [
    '000001111111111000',
    '000011111111111100',
    '000111111111111110',
    '001111111111111100',
    '001111111111110000',
    '001111111110000000',
    '000111110000000000',
    '000000000011111000',
    '000000011111111100',
    '000011111111111100',
    '001111111111111100',
    '011111111111111000',
    '011111111111110000',
    '001111111111000000',
  ];

  const isCard = variant === 'dark-card';

  return (
    <svg
      viewBox="0 0 216 168"
      className={className}
      role="img"
      aria-label="Yuvraj Singh monogram emblem"
    >
      {rows.map((row, rIdx) =>
        row.split('').map((cell, cIdx) => {
          const active = cell === '1';
          if (!isCard && !active) return null;
          const cx = 12 + cIdx * 11.2;
          const cy = 12 + rIdx * 11.2;
          if (isCard) {
            return (
              <circle
                key={`${rIdx}-${cIdx}`}
                cx={cx}
                cy={cy}
                r={active ? 4.1 : 1.5}
                fill={active ? '#191816' : 'rgba(25,24,22,0.28)'}
              />
            );
          }
          return (
            <circle
              key={`${rIdx}-${cIdx}`}
              cx={cx}
              cy={cy}
              r={4.2}
              fill={
                variant === 'back'
                  ? 'rgba(20, 29, 78, 0.42)'
                  : `rgba(222, 232, 255, ${0.65 + ((rIdx + cIdx) % 3) * 0.1})`
              }
            />
          );
        })
      )}
    </svg>
  );
};

/**
 * Blue duotone halftone/pixel-grid developer portrait inspired by Screenshot 323.
 */
export const HalftonePortrait: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Coral offset block shadow */}
      <div
        aria-hidden="true"
        className="absolute top-2 left-2 w-full h-full bg-[#ef6b63]"
      />
      <div className="relative w-full h-full bg-[#3f55e0] overflow-hidden border border-[#2d3eb5]/30">
        <svg viewBox="0 0 180 200" className="w-full h-full" aria-label="Halftone engineer portrait">
          <defs>
            <pattern id="halftone-dots" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="rgba(255,255,255,0.22)" />
            </pattern>
          </defs>
          <rect width="180" height="200" fill="#3a52e0" />
          <rect width="180" height="200" fill="url(#halftone-dots)" />
          {/* Stylized developer visor/helmet silhouette in crisp white halftone blocks */}
          <path
            d="M42 195 C42 146 66 132 90 132 C114 132 138 146 138 195 Z"
            fill="#eef2ff"
            opacity="0.92"
          />
          <circle cx="90" cy="88" r="44" fill="#eef2ff" />
          {/* Visor cutout */}
          <path
            d="M58 80 C58 60 122 60 122 80 C124 102 110 115 90 115 C70 115 56 102 58 80 Z"
            fill="#2b3eb8"
          />
          {/* Visor reflection */}
          <path
            d="M68 74 Q82 67 98 73"
            stroke="#eef2ff"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="109" cy="80" r="3.5" fill="#eef2ff" />
          {/* Subtle halftone scan overlay */}
          <rect width="180" height="200" fill="url(#halftone-dots)" opacity="0.5" />
          {/* Pixel corner sparkles */}
          <rect x="24" y="34" width="6" height="6" fill="#eef2ff" opacity="0.8" />
          <rect x="148" y="48" width="5" height="5" fill="#eef2ff" opacity="0.7" />
          <rect x="140" y="132" width="6" height="6" fill="#eef2ff" opacity="0.65" />
        </svg>
      </div>
    </div>
  );
};

/**
 * Metallic serrated "BUILD MACHINE" seal badge
 */
export const BuildMachineSeal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    className={className}
    role="img"
    aria-label="Full Stack Build Machine seal"
  >
    <defs>
      <linearGradient id="seal-metal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f3f3f0" />
        <stop offset="50%" stopColor="#c9c9c2" />
        <stop offset="100%" stopColor="#e8e8e2" />
      </linearGradient>
    </defs>
    <g transform="translate(60,60)">
      {Array.from({ length: 24 }).map((_, i) => (
        <rect
          key={i}
          x="-46"
          y="-46"
          width="92"
          height="92"
          rx="8"
          fill="url(#seal-metal)"
          stroke="#777670"
          strokeWidth="0.6"
          transform={`rotate(${i * 15})`}
        />
      ))}
      <circle r="41" fill="url(#seal-metal)" stroke="#5f5e58" strokeWidth="1.2" />
      <circle r="34" fill="none" stroke="#45443f" strokeWidth="1" strokeDasharray="2 2" />
      <text
        y="-19"
        textAnchor="middle"
        fill="#242320"
        fontSize="7"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="JetBrains Mono, monospace"
      >
        FULL STACK
      </text>
      <rect x="-33" y="-7" width="66" height="15" rx="2" fill="#23221f" />
      <text
        y="3.5"
        textAnchor="middle"
        fill="#f7f4ec"
        fontSize="7.5"
        fontWeight="800"
        letterSpacing="0.8"
        fontFamily="Barlow Condensed, sans-serif"
      >
        BUILD MACHINE
      </text>
      <text
        y="25"
        textAnchor="middle"
        fill="#242320"
        fontSize="6.5"
        fontWeight="700"
        letterSpacing="1.1"
        fontFamily="JetBrains Mono, monospace"
      >
        SHIPPING 2026
      </text>
    </g>
  </svg>
);

/**
 * Gold foil seal for Spread 6 ("VERIFIED 2026-2027")
 */
export const GoldFoilSeal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Verified 2026-2027 gold seal">
    <defs>
      <radialGradient id="gold-foil" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#fbe38e" />
        <stop offset="55%" stopColor="#d8a332" />
        <stop offset="100%" stopColor="#9c6e14" />
      </radialGradient>
    </defs>
    <g transform="translate(60,60)">
      {Array.from({ length: 30 }).map((_, i) => (
        <polygon
          key={i}
          points="-3,-54 3,-54 0,-46"
          fill="url(#gold-foil)"
          transform={`rotate(${i * 12})`}
        />
      ))}
      <circle r="47" fill="url(#gold-foil)" stroke="#8a5f0f" strokeWidth="1" />
      <circle r="39" fill="none" stroke="#6f4a08" strokeWidth="1" strokeDasharray="1.5 2.5" />
      <text
        y="-11"
        textAnchor="middle"
        fill="#4f3304"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="JetBrains Mono, monospace"
      >
        PRODUCTION
      </text>
      <text
        y="9"
        textAnchor="middle"
        fill="#3b2402"
        fontSize="20"
        fontWeight="800"
        fontFamily="Barlow Condensed, sans-serif"
      >
        2027
      </text>
      <text
        y="22"
        textAnchor="middle"
        fill="#4f3304"
        fontSize="6.5"
        fontWeight="700"
        letterSpacing="1"
        fontFamily="JetBrains Mono, monospace"
      >
        READY TO SHIP
      </text>
    </g>
  </svg>
);

/**
 * Vintage "Greetings from Noida" Postcard Sticker
 */
export const GreetingsPostcard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-[#f7f4ec] p-1.5 shadow-md border border-black/10 ${className}`}
    style={{ transform: 'rotate(-5deg)' }}
  >
    <div
      className="w-full h-full p-2.5 flex flex-col justify-between relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #8cc3de 0%, #c8dfcf 52%, #2b5c49 100%)',
      }}
    >
      <div className="text-[10px] font-editorial italic text-[#17303d] leading-none">
        Greetings from
      </div>
      {/* Architectural skyline & code motif */}
      <svg viewBox="0 0 120 48" className="w-full h-11 my-1" aria-hidden="true">
        <circle cx="96" cy="14" r="9" fill="#f7d574" opacity="0.9" />
        <path d="M0 44 L22 28 L44 36 L68 20 L92 34 L120 26 L120 48 L0 48 Z" fill="#1f4938" />
        <rect x="64" y="10" width="8" height="22" fill="#f2ead8" />
        <polygon points="63,10 73,10 68,4" fill="#d95b43" />
      </svg>
      <div>
        <div className="font-display text-sm font-extrabold tracking-wide text-[#f7eed7] leading-none">
          NOIDA, INDIA
        </div>
        <div className="font-mono-tech text-[7.5px] tracking-widest text-white/85 uppercase mt-0.5">
          FULL STACK ENGINEER
        </div>
      </div>
    </div>
  </div>
);

/**
 * Tilted "HELLO my name is Yuvraj" sticker
 */
export const HelloNameSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-white rounded-lg shadow-md border border-black/15 overflow-hidden select-none ${className}`}
    style={{ transform: 'rotate(-10deg)' }}
  >
    <div className="bg-[#e84b44] px-3 py-1 text-center text-white">
      <div className="font-display text-sm font-extrabold tracking-wider leading-none">HELLO</div>
      <div className="text-[7px] font-medium tracking-wide opacity-95">my name is</div>
    </div>
    <div className="px-3 py-2 text-center bg-white">
      <span className="font-editorial italic font-bold text-lg text-[#191815] tracking-tight">
        Yuvraj
      </span>
    </div>
    <div className="bg-[#e84b44] py-0.5 text-center text-[6px] font-mono-tech text-white tracking-widest uppercase">
      ENGINEER · CLASS OF 2026
    </div>
  </div>
);

/**
 * Perforated "ADMIT ONE" boarding pass / ticket stub
 */
export const AdmitOneTicket: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-[#f2efe8] text-[#1f1e1b] shadow-lg border border-black/15 px-3 py-3 flex flex-col justify-between relative ${className}`}
    style={{
      transform: 'rotate(9deg)',
      backgroundImage:
        'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(210,224,218,0.35) 55%, rgba(242,217,195,0.35) 100%)',
    }}
  >
    <div className="border-b border-dashed border-black/25 pb-2 text-center">
      <div className="font-display text-base font-extrabold tracking-wide leading-none">
        ADMIT ONE
      </div>
      <div className="font-mono-tech text-[7px] tracking-widest text-black/60 mt-0.5">
        IMMEDIATE JOINER
      </div>
    </div>
    <div className="py-3 flex items-center justify-center">
      <span
        className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#1c1b18]"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        LIVE PRODUCTION
      </span>
    </div>
    <div className="border-t border-dashed border-black/25 pt-1.5">
      <div className="flex justify-between font-mono-tech text-[6.5px] text-black/65 mb-1">
        <span>06 LIVE</span>
        <span>FULL STACK</span>
      </div>
      <div className="flex items-stretch gap-[1.5px] h-4 justify-center">
        {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1].map((w, idx) => (
          <div
            key={idx}
            className="bg-[#1e1d1a]"
            style={{ width: `${w}px` }}
          />
        ))}
      </div>
    </div>
  </div>
);

/**
 * Classic scalloped perforated rectangular postage stamp frame with aged cream paper
 * and crisp thin black inner border rectangle matching the shared stamp reference.
 */
export const PostageStampFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}> = ({ children, className = '', innerClassName = '' }) => (
  <div className={`inline-block drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)] ${className}`}>
    <div className="postage-paper postage-scallop p-[5px] sm:p-[6px] w-full h-full">
      <div
        className={`w-full h-full border-[1.25px] border-[#1f1d18] flex flex-col justify-between overflow-hidden ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  </div>
);

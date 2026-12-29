import React from 'react';

const COLS = Array.from({ length: 24 }, (_, i) => i + 1);
const ROWS = Array.from({ length: 10 }, (_, i) => i + 1);

export const CuttingMatBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between select-none"
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #3d8359 0%, #2c6844 58%, #1e4d31 100%)',
      }}
    >
      {/* Fine self-healing mat grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.3) 0.75px, transparent 0.75px), radial-gradient(rgba(0,0,0,0.35) 0.75px, transparent 0.75px)',
          backgroundSize: '12px 12px',
          backgroundPosition: '0 0, 6px 6px',
        }}
      />

      {/* Precision Cutting Mat Grid & Ruler Frame (desktop/tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 sm:inset-8 lg:inset-10 hidden sm:block"
      >
        {/* Top Ruler Numbers */}
        <div className="absolute -top-5 left-0 right-0 flex justify-around px-3">
          {COLS.map((n) => (
            <span
              key={`top-${n}`}
              className="font-mono-tech text-[10px] text-white/55 tracking-tight"
            >
              {n}
            </span>
          ))}
        </div>

        {/* Bottom Ruler Numbers */}
        <div className="absolute -bottom-5 left-0 right-0 flex justify-around px-3">
          {COLS.map((n) => (
            <span
              key={`bot-${n}`}
              className="font-mono-tech text-[10px] text-white/55 tracking-tight"
            >
              {n}
            </span>
          ))}
        </div>

        {/* Left Ruler Numbers */}
        <div className="absolute top-0 bottom-0 -left-5 flex flex-col justify-around py-2">
          {ROWS.map((n) => (
            <span
              key={`left-${n}`}
              className="font-mono-tech text-[10px] text-white/55 tracking-tight"
            >
              {n}
            </span>
          ))}
        </div>

        {/* Right Ruler Numbers */}
        <div className="absolute top-0 bottom-0 -right-5 flex flex-col justify-around py-2">
          {ROWS.map((n) => (
            <span
              key={`right-${n}`}
              className="font-mono-tech text-[10px] text-white/55 tracking-tight"
            >
              {n}
            </span>
          ))}
        </div>

        {/* Outer Ruler Frame */}
        <div
          className="w-full h-full border border-white/35 relative"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px),
              linear-gradient(45deg, rgba(255,255,255,0.03) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(255,255,255,0.03) 25%, transparent 25%)
            `,
            backgroundSize: 'calc(100% / 24) calc(100% / 10), calc(100% / 24) calc(100% / 10), 120px 120px, 120px 120px',
          }}
        >
          {/* Millimeter top & bottom edge ticks */}
          <div
            className="absolute top-0 left-0 right-0 h-2 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(255,255,255,0.8) 0 1px, transparent 1px 6px)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-2 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(255,255,255,0.8) 0 1px, transparent 1px 6px)',
            }}
          />
        </div>
      </div>

      {/* Soft Dappled Sunlight & Leaf Shadow Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-20"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full animate-leaf-sway opacity-35"
          style={{ filter: 'blur(26px)' }}
        >
          <g fill="#0c2617">
            <ellipse cx="140" cy="180" rx="190" ry="95" transform="rotate(-24 140 180)" />
            <ellipse cx="320" cy="110" rx="150" ry="65" transform="rotate(14 320 110)" />
            <ellipse cx="80" cy="430" rx="170" ry="85" transform="rotate(-38 80 430)" />
            <ellipse cx="260" cy="670" rx="210" ry="90" transform="rotate(18 260 670)" />
            <ellipse cx="1180" cy="140" rx="220" ry="85" transform="rotate(-22 1180 140)" />
            <ellipse cx="1340" cy="390" rx="180" ry="95" transform="rotate(28 1340 390)" />
            <ellipse cx="1120" cy="720" rx="230" ry="100" transform="rotate(-18 1120 720)" />
            <ellipse cx="740" cy="490" rx="150" ry="55" transform="rotate(-32 740 490)" />
            <ellipse cx="590" cy="240" rx="125" ry="50" transform="rotate(22 590 240)" />
          </g>
        </svg>
      </div>

      {/* Main Interactive Layer */}
      <div className="relative z-10 flex-1 flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

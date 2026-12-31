import React from 'react';

const COLS = Array.from({ length: 24 }, (_, i) => i + 1);
const ROWS = Array.from({ length: 10 }, (_, i) => i + 1);

export const CuttingMatBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      className="relative min-h-screen lg:h-screen lg:overflow-hidden w-full overflow-x-hidden flex flex-col justify-between select-none"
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

      {/* HDRI Studio Environment Lighting (replaces harsh leaf shadows) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        {/* Warm Key Softbox (top-left) */}
        <div
          className="absolute -top-[20%] -left-[12%] w-[75vw] h-[75vh] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle at center, rgba(255, 250, 236, 0.24) 0%, rgba(255, 250, 236, 0.06) 45%, transparent 72%)',
            filter: 'blur(40px)',
          }}
        />
        {/* Cool Sky Fill Bounce (top-right) */}
        <div
          className="absolute -top-[18%] -right-[10%] w-[65vw] h-[65vh] rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle at center, rgba(196, 228, 255, 0.18) 0%, rgba(196, 228, 255, 0.04) 48%, transparent 74%)',
            filter: 'blur(48px)',
          }}
        />
        {/* Satin Mat Specular Grazing Reflection */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'linear-gradient(155deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 34%, transparent 62%, rgba(255,255,255,0.06) 100%)',
          }}
        />
      </div>

      {/* Main Interactive Layer */}
      <div className="relative z-10 flex-1 flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

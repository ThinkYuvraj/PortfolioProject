import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GreetingsPostcard } from '../PassportArt';
import { IDENTITY } from '../../data/portfolioData';

interface CoverSpreadProps {
  onOpenPassport: () => void;
}

export const CoverSpread: React.FC<CoverSpreadProps> = ({ onOpenPassport }) => {
  return (
    <div className="relative flex items-center justify-center animate-spread-enter">
      <div className="relative group">
        {/* Tucked Postcard peeking out the top */}
        <div className="hidden sm:block absolute -top-9 left-14 w-32 h-24 z-0 pointer-events-none transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-rotate-2">
          <GreetingsPostcard className="w-full h-full" />
        </div>

        {/* Tucked Ticket / Stamp edge peeking right */}
        <div
          aria-hidden="true"
          className="hidden sm:flex absolute top-28 -right-6 w-14 h-24 bg-[#f4efe5] rounded-r-md shadow-md border border-black/15 z-0 flex-col justify-between p-2 rotate-3 pointer-events-none transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:rotate-6"
        >
          <div className="w-full h-2 bg-[#3d56d8]/80 rounded-xs" />
          <div className="font-mono-tech text-[7px] text-[#35332d] leading-tight">
            FS·DEV
            <br />
            2026
          </div>
        </div>

        {/* Tucked Red Stub bottom right */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute bottom-12 -right-7 w-16 h-24 bg-[#e8554e] rounded-md shadow-md border border-white/40 z-0 rotate-6 pointer-events-none transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:translate-y-1 group-hover:rotate-12"
        >
          <div className="h-6 bg-white/95 mt-2 mx-1.5 rounded-xs" />
        </div>

        {/* Tucked Barcode Ticket peeking bottom */}
        <div
          aria-hidden="true"
          className="hidden sm:flex absolute -bottom-8 left-20 w-36 h-14 bg-[#f3efe6] rounded-xs shadow-md border border-black/10 z-0 flex-col justify-center items-center px-3 -rotate-2 pointer-events-none transition-transform duration-300 ease-out group-hover:translate-y-2 group-hover:-rotate-4"
        >
          <div className="font-mono-tech text-[6.5px] tracking-widest text-black/60 mb-1">
            NOIDA · FULL STACK · 2026
          </div>
          <div className="flex items-stretch gap-[1.5px] h-4 w-full justify-center">
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1].map((w, idx) => (
              <div key={idx} className="bg-[#23221f]" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>

        {/* Closed Blue Leather Passport Cover */}
        <button
          type="button"
          onClick={onOpenPassport}
          aria-label="Open Yuvraj Singh Engineer Passport"
          className="relative z-10 w-[300px] sm:w-[390px] lg:w-[460px] h-[440px] sm:h-[510px] lg:h-[560px] rounded-l-md rounded-r-2xl leather-cover text-left p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[0.6deg] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
        >
          {/* Left Spine Crease & Stitching */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3.5 w-[2px] bg-black/25 shadow-[1px_0_0_rgba(255,255,255,0.14)]"
          />
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-6 border-l border-dashed border-white/25"
          />

          {/* Top Row */}
          <div className="pl-5 flex items-start justify-between text-white/85">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase">
              {IDENTITY.role}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.16em]">2026</span>
          </div>

          {/* Center Title + Embossed Emblem */}
          <div className="pl-5 flex flex-col items-center text-center my-auto">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[0.04em] text-[#eef2ff] leading-[0.95] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] uppercase">
              ENGINEER
              <br />
              PASSPORT
            </h1>

            <div className="my-5 sm:my-6 w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden">
              <img
                src="/assets/halftone-portrait.png"
                alt={IDENTITY.name}
                className="w-full h-full object-cover object-top invert contrast-125 mix-blend-screen opacity-95"
              />
            </div>
          </div>

          {/* Bottom Foil Name & Open Affordance */}
          <div className="pl-5 flex items-end justify-between gap-2">
            <div>
              <div className="font-mono-tech text-[9px] tracking-[0.18em] text-white/65 uppercase">
                NOIDA · INDIA
              </div>
              <div className="font-display text-lg sm:text-xl font-bold tracking-[0.12em] text-[#f1f5ff] uppercase mt-0.5">
                {IDENTITY.name}
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
              <span>Open</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};

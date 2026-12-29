import React, { useState } from 'react';
import { IDENTITY, PROFILE_STAMPS, StampItem } from '../../data/portfolioData';
import { HalftonePortrait, HelloNameSticker, PostageStampFrame } from '../PassportArt';

export const ProfileSpread: React.FC = () => {
  const [selectedStamp, setSelectedStamp] = useState<StampItem>(
    PROFILE_STAMPS.find((s) => s.highlighted) || PROFILE_STAMPS[0]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#f3eee4]">
      {/* LEFT PAGE: Identity & MRZ */}
      <div className="paper-cream spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full border-b lg:border-b-0 lg:border-r border-black/10 relative">
        <div>
          {/* Kicker */}
          <div className="flex items-center gap-2.5 mb-4">
            <span className="bg-[#1b1a17] text-[#f3eee4] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest">
              № 01
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#3c3932] uppercase">
              YOUR PROFILE
            </span>
          </div>

          {/* Portrait + Key Specs */}
          <div className="flex items-start gap-5 sm:gap-6">
            <HalftonePortrait className="w-36 h-44 sm:w-40 sm:h-48 shrink-0" />

            <div className="space-y-3.5 pt-1 min-w-0">
              <div>
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-[#5e594f] uppercase">
                  EXPERIENCE
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#3c50dc] leading-none mt-1">
                  SEP 2025–NOW
                </div>
                <div className="text-xs text-[#4b473f] mt-0.5">Marketinglu · Full-Time</div>
              </div>

              <div className="border-t border-black/10 pt-2.5">
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-[#5e594f] uppercase">
                  REPOSITORIES
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#1d1c19] leading-none mt-1 tabular-nums">
                  {IDENTITY.totalRepos}
                </div>
                <div className="text-xs text-[#4b473f] mt-0.5">GitHub /ThinkYuvraj</div>
              </div>

              <div className="border-t border-black/10 pt-2.5">
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-[#5e594f] uppercase">
                  BASE
                </div>
                <div className="text-xs font-semibold text-[#1d1c19] mt-0.5">
                  Noida, UP, India
                </div>
              </div>
            </div>
          </div>

          {/* Bold Offset Display Name */}
          <div className="mt-5 relative">
            <div
              aria-hidden="true"
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#ef6b63] leading-none uppercase translate-x-[2px] translate-y-[2px]"
            >
              {IDENTITY.name}
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#3c50dc] leading-none uppercase relative -mt-[1em]">
              {IDENTITY.name}
            </h2>
          </div>
        </div>

        {/* Machine-Readable Passport Strip */}
        <div className="mt-4 bg-[#e5dfd2] border border-black/10 px-3.5 py-2.5 rounded-xs">
          <div className="font-mono-tech text-[9.5px] sm:text-[10px] leading-relaxed tracking-[0.1em] text-[#454139] break-all">
            P&lt;IND&lt;&lt;YUVRAJ&lt;&lt;SINGH&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
            <br />
            FS2026&lt;&lt;REACT&lt;&lt;NODE&lt;&lt;TS&lt;&lt;PSQL&lt;&lt;AWS&lt;&lt;26
          </div>
        </div>
      </div>

      {/* RIGHT PAGE: Passport Stamps Grid + Name Sticker */}
      <div className="paper-cream spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full relative">
        {/* Vertical perforated edge lettering */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-2 top-8 font-mono-tech text-[10px] tracking-[0.35em] text-black/25 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          FULL STACK
        </div>

        <div>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1b1a17] uppercase leading-none">
            YOUR STACK, STAMPED
          </h3>
          <p className="font-editorial text-xs sm:text-sm text-[#3a362f] mt-1.5 leading-snug max-w-[38ch]">
            B.Tech CSE graduate (Amity University, 2026) building production web apps across
            TypeScript, Node.js, and PostgreSQL. Click any stamp to inspect.
          </p>

          {/* 4x3 Interactive Rectangular Scalloped Stamps Grid */}
          <div className="grid grid-cols-4 gap-2 mt-3.5 pr-0 sm:pr-4">
            {PROFILE_STAMPS.map((stamp, idx) => {
              const isSelected = selectedStamp.id === stamp.id;
              const tilt = Math.round(stamp.rotation * 0.4);
              return (
                <button
                  key={stamp.id}
                  type="button"
                  onClick={() => setSelectedStamp(stamp)}
                  style={{ transform: `rotate(${tilt}deg)` }}
                  aria-pressed={isSelected}
                  className="group relative stamp-spring hover:scale-[1.07] hover:-translate-y-0.5 hover:z-10 focus-visible:outline-2 focus-visible:outline-[#3c50dc] cursor-pointer text-left"
                >
                  <PostageStampFrame
                    className="w-full h-[74px]"
                    innerClassName={`p-1 transition-colors ${
                      stamp.highlighted
                        ? 'bg-[#3c50dc] text-white'
                        : isSelected
                        ? 'bg-[#e6ebfb] text-[#1c2a8a]'
                        : 'bg-[#f8f3e7] text-[#1f1d18]'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between font-mono-tech text-[5.5px] leading-none ${
                        stamp.highlighted ? 'text-white/80' : 'text-[#1f1d18]/65'
                      }`}
                    >
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span>26</span>
                    </div>

                    <div className="my-auto text-center px-0.5">
                      <div
                        className={`font-display text-xs sm:text-sm font-extrabold leading-none tracking-tight ${
                          stamp.highlighted ? 'text-white' : 'text-[#2c4099]'
                        }`}
                      >
                        {stamp.code}
                      </div>
                      <div
                        className={`font-mono-tech text-[5.5px] sm:text-[6px] leading-tight mt-0.5 uppercase truncate ${
                          stamp.highlighted ? 'text-white/90' : 'text-[#3a362f]'
                        }`}
                      >
                        {stamp.sublabel}
                      </div>
                    </div>

                    <div
                      className={`h-[2.5px] w-full ${
                        stamp.highlighted
                          ? 'bg-[#ef6b63]'
                          : isSelected
                          ? 'bg-[#3c50dc]'
                          : 'bg-[#1f1d18]/20'
                      }`}
                    />
                  </PostageStampFrame>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stamp Inspector + Tilted HELLO Sticker */}
        <div className="mt-3 flex items-end justify-between gap-3">
          <div className="flex-1 border-t border-black/15 pt-2.5 pr-1">
            <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#3c50dc] uppercase font-semibold">
              {selectedStamp.label} · {selectedStamp.category}
            </div>
            <p className="text-[11.5px] text-[#2b2924] mt-0.5 leading-snug">
              {selectedStamp.detail}
            </p>
          </div>

          <div className="hidden sm:block w-24 shrink-0 mr-1">
            <HelloNameSticker className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

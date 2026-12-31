import React from 'react';
import { IDENTITY } from '../../data/portfolioData';
import { GoldFoilSeal, PostageStampFrame } from '../PassportArt';

export const NumbersSpread: React.FC = () => {
  const miniStamps = [
    { label: 'REACT/TS', img: '/assets/stamps/stamp-01.jpg', code: '01' },
    { label: 'NODE.JS', img: '/assets/stamps/stamp-04.jpg', code: '02' },
    { label: 'POSTGRES', img: '/assets/stamps/stamp-02.jpg', code: '03' },
    { label: 'MONGODB', img: '/assets/stamps/stamp-07.jpg', code: '04' },
    { label: 'SOCKET.IO', img: '/assets/stamps/stamp-09.jpg', code: '05' },
    { label: 'AWS/CI', img: '/assets/stamps/stamp-03.jpg', code: '06' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#f3eee4]">
      {/* LEFT PAGE: Summary by the Numbers */}
      <div className="paper-cream spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full border-b lg:border-b-0 lg:border-r border-black/10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="bg-[#1b1a17] text-[#f3eee4] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest">
              № 06
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#3c3932] uppercase">
              EXIT 2026
            </span>
          </div>

          <h2 className="font-editorial text-2xl sm:text-3xl text-[#1c1b18] leading-tight mt-3">
            Your engineering,
            <br />
            by the numbers.
          </h2>

          {/* 3 Horizontal Metric Rows */}
          <div className="mt-4 divide-y divide-black/10">
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="font-display text-5xl sm:text-6xl font-normal text-[#1c1b18] leading-none tabular-nums">
                {IDENTITY.totalRepos}
              </span>
              <span className="font-editorial text-sm font-medium bg-[#ee6561] text-[#1c1a17] px-3.5 py-1 rounded-full whitespace-nowrap shrink-0">
                repos shipped
              </span>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="font-display text-5xl sm:text-6xl font-normal text-[#1c1b18] leading-none tabular-nums">
                1.5+
              </span>
              <span className="font-editorial text-sm font-medium bg-[#ebb939] text-[#1c1a17] px-3.5 py-1 rounded-full whitespace-nowrap shrink-0">
                years building
              </span>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="font-display text-5xl sm:text-6xl font-normal text-[#1c1b18] leading-none tabular-nums">
                {IDENTITY.cgpa}
              </span>
              <span className="font-editorial text-sm font-medium bg-[#6dd2b8] text-[#15241f] px-3.5 py-1 rounded-full whitespace-nowrap shrink-0">
                Amity CSE CGPA
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Mini Scalloped Stamp Strip */}
        <div className="mt-3 bg-[#e6e0d3] border border-black/10 p-2.5 rounded-xs">
          <div className="font-mono-tech text-[8px] tracking-[0.16em] text-[#585146] uppercase mb-1.5">
            CORE STACK VERIFIED
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {miniStamps.map((st) => (
              <PostageStampFrame
                key={st.label}
                className="w-full h-[64px]"
                innerClassName="p-1 bg-[#f7f2e6]"
              >
                <div className="flex justify-between font-mono-tech text-[5px] text-[#1f1d18]/75 leading-none">
                  <span>{st.code}</span>
                  <span>26</span>
                </div>
                <div className="w-full flex-1 my-0.5 overflow-hidden rounded-[1px] bg-[#f8f3e7]">
                  <img
                    src={st.img}
                    alt={st.label}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-display text-[7.5px] font-extrabold text-[#1c1b18] tracking-tight truncate w-full text-center leading-none">
                  {st.label}
                </span>
              </PostageStampFrame>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PAGE: SHIP IT IN 2027? + Ink Stamp + Gold Foil Seal */}
      <div className="paper-cream spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full relative">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-2 top-8 font-mono-tech text-[10px] tracking-[0.35em] text-black/25 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          NOIDA · 2027
        </div>

        <div className="pr-0 sm:pr-5">
          <h2 className="font-display text-6xl sm:text-7xl font-extrabold text-[#ee6561] leading-[0.88] uppercase tracking-tight">
            SHIP IT
            <br />
            IN 2027?
          </h2>

          <div className="mt-7 border-t border-black/10 pt-5">
            <div className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[#665f54] uppercase">
              CURRENTLY SHIPPING AT
            </div>
            <div className="font-editorial text-2xl text-[#1c1b18] mt-1">Marketinglu</div>
            <p className="font-editorial text-sm text-[#4a453d] mt-1 leading-relaxed max-w-[34ch]">
              Full Stack Engineer since Sep 2025 · Immediate joiner for full-time engineering roles
              &amp; custom web/app builds.
            </p>
          </div>
        </div>

        {/* Bottom Ink Stamp & Gold Foil Seal */}
        <div className="mt-6 flex items-center justify-between gap-4 pr-0 sm:pr-5">
          <div
            className="border-2 border-[#252420] px-4 py-2.5 text-center bg-transparent"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <div className="font-mono-tech text-[7px] tracking-[0.2em] text-[#252420]/75 uppercase">
              YUVRAJ SINGH
            </div>
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#1c1b18] tracking-wide leading-tight">
              EXIT 2026
            </div>
            <div className="font-mono-tech text-[7px] tracking-[0.2em] text-[#252420]/75 uppercase">
              CLEARED · READY
            </div>
          </div>

          <div className="w-24 sm:w-28 shrink-0">
            <GoldFoilSeal className="w-full h-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

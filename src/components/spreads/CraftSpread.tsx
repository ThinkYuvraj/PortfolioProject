import React, { useState } from 'react';
import {
  CERTIFICATIONS,
  DOMAIN_PROFICIENCY,
  EDUCATION,
  GITHUB_BADGES,
} from '../../data/portfolioData';
import { GreetingsPostcard } from '../PassportArt';

export const CraftSpread: React.FC = () => {
  const [rightTab, setRightTab] = useState<'stack' | 'credentials'>('stack');

  const wheelSegments = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * 360) / 16;
    const isAccent = i >= 6 && i <= 10;
    return { angle, isAccent, length: isAccent ? 38 : 24 + (i % 3) * 6 };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#f3eee4]">
      {/* LEFT PAGE: Royal Indigo Editorial Spread */}
      <div className="paper-indigo spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full text-white">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="bg-white/95 text-[#4653df] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest font-bold">
              № 04
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-white/85 uppercase">
              CRAFT &amp; CREDENTIALS
            </span>
          </div>

          <p className="font-editorial text-lg sm:text-xl text-white/95 mt-4">
            You build best with
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal leading-[1.03] mt-1 tracking-tight">
            <span className="text-white block">End-to-End</span>
            <span className="text-[#f4d03f] block">TypeScript.</span>
          </h2>
        </div>

        {/* Radial Engineering Wheel */}
        <div className="my-2 flex items-center justify-center">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
              {wheelSegments.map((seg, idx) => (
                <g key={idx} transform={`translate(100,100) rotate(${seg.angle})`}>
                  <rect
                    x="-5"
                    y={-52 - seg.length}
                    width="10"
                    height={seg.length}
                    rx="1.5"
                    fill={seg.isAccent ? '#f4d03f' : 'rgba(255,255,255,0.28)'}
                  />
                </g>
              ))}
              <circle cx="100" cy="100" r="38" fill="rgba(255,255,255,0.08)" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono-tech text-[8px] tracking-[0.16em] text-white/80 uppercase">
                CORE STACK
              </span>
              <span className="font-display text-lg font-extrabold tracking-wide text-[#f4d03f] leading-tight mt-0.5">
                REACT · NODE
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-white/85 border-t border-white/15 pt-3">
          <span>Frontend · APIs · SQL · Real-Time</span>
          <span className="font-mono-tech text-[10px] text-[#f4d03f]">
            {GITHUB_BADGES.join(' · ')}
          </span>
        </div>
      </div>

      {/* RIGHT PAGE: Cream Metrics + Postcard + Education/Certifications */}
      <div className="paper-cream spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full relative">
        {/* Tilted Postcard tucked top-right */}
        <div className="hidden sm:block absolute top-3.5 right-4 w-28 h-21 z-10 pointer-events-none">
          <GreetingsPostcard className="w-full h-full" />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 pr-0 sm:pr-28">
            <div>
              <div className="font-editorial text-sm text-[#3a362f]">
                Engineering depth &amp; academic record
              </div>
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#4653df] leading-none mt-1 tabular-nums">
                16+ <span className="text-xl text-[#1c1b18] font-editorial font-normal">tools</span>
              </div>
            </div>
          </div>

          {/* Segmented Switch: Stack Bars vs Education & Certs */}
          <div className="mt-3.5 inline-flex items-center gap-1 p-1 bg-[#e5dfd2] rounded-lg">
            <button
              type="button"
              onClick={() => setRightTab('stack')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rightTab === 'stack'
                  ? 'bg-[#1c1b18] text-white'
                  : 'text-[#3a362f] hover:text-[#1c1b18]'
              }`}
            >
              Stack Breakdown
            </button>
            <button
              type="button"
              onClick={() => setRightTab('credentials')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rightTab === 'credentials'
                  ? 'bg-[#1c1b18] text-white'
                  : 'text-[#3a362f] hover:text-[#1c1b18]'
              }`}
            >
              Education &amp; Certs
            </button>
          </div>

          {rightTab === 'stack' ? (
            <div className="mt-4">
              {/* Verification Checklist Blocks */}
              <div className="flex items-center gap-1.5 mb-4">
                {['TS', 'UI', 'API', 'DB', 'OPS'].map((k) => (
                  <div
                    key={k}
                    className="w-8 h-8 bg-[#f4d03f] border border-black/15 flex flex-col items-center justify-center shadow-xs"
                  >
                    <span className="font-mono-tech text-[6.5px] text-[#3a3216] font-bold">
                      {k}
                    </span>
                    <span className="font-display text-xs font-bold text-[#4653df] leading-none">
                      ✓
                    </span>
                  </div>
                ))}
                <div className="ml-2 text-[11px] text-[#4d483f] leading-tight">
                  GitHub Badges:
                  <br />
                  <strong className="text-[#1c1b18]">Quickdraw · Pull Shark ×2 · YOLO</strong>
                </div>
              </div>

              {/* Clean Vertical Bar Chart */}
              <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#5e584d] uppercase mb-2.5">
                PRODUCTION FOCUS ACROSS DOMAINS
              </div>
              <div className="grid grid-cols-6 gap-2.5 items-end h-28 pt-2 border-b border-black/15 pb-2">
                {DOMAIN_PROFICIENCY.map((item) => (
                  <div key={item.label} className="flex flex-col items-center h-full justify-end">
                    <div className="w-full flex-1 flex items-end justify-center">
                      <div
                        title={`${item.fullLabel}: ${item.score}%`}
                        className={`w-full max-w-[34px] rounded-t-xs transition-all ${
                          item.highlight ? 'bg-[#4653df]' : 'bg-[#4653df]/35'
                        }`}
                        style={{ height: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-6 gap-2.5 mt-1.5 text-center">
                {DOMAIN_PROFICIENCY.map((item) => (
                  <span
                    key={item.label}
                    className={`font-mono-tech text-[9px] tracking-wider ${
                      item.highlight ? 'font-bold text-[#1c1b18]' : 'text-[#5c564b]'
                    }`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-3.5 space-y-2.5 pr-0 sm:pr-4">
              <div className="space-y-2">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="border-b border-black/10 pb-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[#1c1b18]">{edu.institution}</span>
                      <span className="font-mono-tech text-[10px] text-[#4653df] font-semibold shrink-0">
                        {edu.score}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#4a453d]">
                      {edu.degree} · {edu.period}
                    </div>
                    {edu.notes && (
                      <div className="text-[10px] text-[#665f54] mt-0.5">{edu.notes}</div>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#5e584d] uppercase mb-1">
                  CERTIFICATIONS
                </div>
                <div className="space-y-1">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.id} className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-medium text-[#1c1b18]">{cert.title}</span>
                      <span className="font-mono-tech text-[10px] text-[#5c564b] shrink-0">
                        {cert.issuer} · {cert.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 text-[11px] text-[#5c564b] font-mono-tech">
          AMITY CSE 2022–2026 · ALGODev CO-LEAD · GSSoC
        </div>
      </div>
    </div>
  );
};

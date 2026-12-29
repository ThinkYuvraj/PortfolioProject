import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { EXPERIENCES, IDENTITY } from '../../data/portfolioData';
import { BuildMachineSeal } from '../PassportArt';

export const JourneySpread: React.FC = () => {
  const [flapOpen, setFlapOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#ee6561]">
      {/* LEFT PAGE: Bold Coral Numeral & Career Anchor */}
      <div className="paper-coral spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full text-[#1c1a17]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="bg-[#1b1a17] text-[#ee6561] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest">
              № 02
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#1c1a17] uppercase font-medium">
              EXPERIENCE &amp; BUILD LOG
            </span>
          </div>

          <div className="mt-4 font-display text-[104px] sm:text-[132px] font-extrabold leading-[0.82] tracking-tighter text-[#1b1a17] tabular-nums">
            {IDENTITY.totalRepos}
          </div>

          <p className="font-editorial text-xl sm:text-2xl text-[#1b1a17] mt-2 leading-snug">
            repositories &amp; production apps built.
          </p>
        </div>

        <div className="mt-5 border-t border-black/15 pt-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#1b1a17]/75 font-mono-tech">
            CURRENT ROLE
          </div>
          <div className="text-base font-bold text-[#1b1a17]">
            Full Stack Engineer · Marketinglu
          </div>
          <p className="text-xs sm:text-sm text-[#241b1a] leading-relaxed">
            Shipping full-stack job portals, CMS tooling, and responsive production code since
            September 2025—following MERN &amp; TypeScript game engineering internships.
          </p>
        </div>
      </div>

      {/* RIGHT PAGE: Coral Overview + Interactive Dark Speckled Pull-Out Flap */}
      <div className="paper-coral spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full relative">
        <div className="flex flex-col justify-between h-full">
          <div className="pr-2 sm:pr-4">
            <div className="border-t border-black/20 pt-3 flex items-baseline justify-between">
              <span className="font-display text-4xl sm:text-5xl font-light text-[#1b1a17] tabular-nums">
                03
              </span>
              <span className="font-editorial text-sm text-[#1b1a17]">engineering roles</span>
            </div>

            <div className="mt-5 space-y-3.5 max-w-[240px]">
              {EXPERIENCES.slice(0, 3).map((exp) => (
                <div key={exp.id} className="border-b border-black/15 pb-2.5">
                  <div className="text-xs font-bold text-[#1b1a17]">{exp.company}</div>
                  <div className="text-[11px] text-[#291a19]">
                    {exp.role} · {exp.period}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between">
            <div className="w-24 sm:w-28">
              <BuildMachineSeal className="w-full h-auto" />
            </div>

            <button
              type="button"
              onClick={() => setFlapOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-1.5 bg-[#1f1e1b] text-[#f3eee4] px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer"
            >
              <span>{flapOpen ? 'Close Log' : 'Open Career Log'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Dark Speckled Pull-Out Flap ("THE LOG") */}
        <div
          className={`lg:absolute lg:top-2 lg:bottom-2 lg:right-2 transition-all duration-300 ease-out rounded-xl paper-charcoal text-[#f3eee4] shadow-2xl border border-white/10 overflow-hidden ${
            flapOpen
              ? 'mt-5 lg:mt-0 lg:left-2 p-5 sm:p-6 z-20'
              : 'mt-5 lg:mt-0 lg:w-[48%] p-5 sm:p-6 z-10'
          }`}
        >
          {!flapOpen ? (
            <button
              type="button"
              onClick={() => setFlapOpen(true)}
              className="w-full h-full flex flex-col justify-between text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ee6561]"
            >
              <div>
                <h3 className="font-display text-5xl sm:text-6xl font-extrabold leading-[0.88] text-[#ee6561] uppercase tracking-tight">
                  THE
                  <br />
                  LOG
                </h3>
                <p className="font-editorial text-xs sm:text-sm text-[#f3eee4]/90 mt-3 leading-relaxed">
                  Every role, internship, and build milestone across 2024–2026.
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#ee6561] group-hover:translate-x-1 transition-transform">
                <span>OPEN ME</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </button>
          ) : (
            <div className="h-full flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3">
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#ee6561] uppercase">
                    CHRONOLOGICAL RECORD
                  </div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white uppercase">
                    ENGINEERING TIMELINE
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFlapOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-md cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Fold Back</span>
                </button>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[395px] pr-1">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="border-b border-white/10 pb-2.5 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm text-white">
                        {exp.role} · <span className="text-[#ee6561]">{exp.company}</span>
                      </span>
                      <span className="font-mono-tech text-[10px] text-white/65">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-[11px] text-white/55 mt-0.5">
                      {exp.location} · {exp.type}
                    </div>
                    <ul className="mt-1 space-y-1 text-xs text-white/85 list-disc list-inside">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

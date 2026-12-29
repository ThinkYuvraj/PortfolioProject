import React from 'react';
import { ExternalLink } from 'lucide-react';
import { IDENTITY, PROJECTS } from '../../data/portfolioData';
import { AdmitOneTicket, PostageStampFrame } from '../PassportArt';

export const DeploymentsSpread: React.FC = () => {
  const liveLinks = [
    {
      name: 'Team Task Manager',
      url: 'https://team-task-manager-ten-umber.vercel.app',
      host: 'Vercel · Real-Time Board',
    },
    {
      name: 'DriveSphere',
      url: 'https://drivesphere-qcfu.onrender.com',
      host: 'Render · Multi-Drive API',
    },
    {
      name: 'Farmers Mill',
      url: 'https://farmmills.onrender.com/',
      host: 'Render · E-Commerce Store',
    },
    {
      name: 'Bee Natural Farms',
      url: 'https://www.beenaturalfarm.in/',
      host: 'Production · WooCommerce',
    },
    {
      name: 'VeriLens AI',
      url: 'https://verilens-multimodal-ai.vercel.app',
      host: 'Vercel · Multimodal AI',
    },
    {
      name: 'Marketinglu',
      url: 'https://marketinglu.com',
      host: 'Production · Job Portal & CMS',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#242422]">
      {/* LEFT PAGE: Mint Teal Split-Flap Counter */}
      <div className="paper-mint spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full relative">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="bg-[#1b1a17] text-[#6dd2b8] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest">
              № 05
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#172823] uppercase font-medium">
              OUT IN THE WORLD
            </span>
          </div>

          {/* Split-Flap Mechanical Board */}
          <div className="mt-4 bg-[#262522] rounded-xl p-5 shadow-xl border border-black/25 relative">
            <div className="flex items-center justify-between text-[#f3eee4]/80 mb-3">
              <span className="font-display text-lg font-extrabold tracking-wide uppercase">
                APPS LIVE ON PROD
              </span>
              <span className="font-mono-tech text-[10px] text-[#6dd2b8]">IN 2026</span>
            </div>

            {/* Split-Flap Digit Tile */}
            <div className="mx-auto w-28 sm:w-32 h-32 sm:h-36 bg-[#3a3834] rounded-lg border border-white/10 shadow-inner flex items-center justify-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-1/2 h-[2px] bg-black/65 z-10"
              />
              <span className="font-display text-8xl font-extrabold text-[#f7f4ec] leading-none tabular-nums">
                {PROJECTS.length}
              </span>
            </div>

            {/* Coral Circular Production Stamp */}
            <div
              className="hidden sm:flex absolute -bottom-6 -right-4 w-22 h-22 rounded-full bg-[#e86b64]/95 border-2 border-dashed border-white/80 text-white flex-col items-center justify-center text-center shadow-md p-2"
              style={{ transform: 'rotate(-10deg)' }}
            >
              <span className="font-mono-tech text-[6.5px] tracking-widest uppercase">
                PRODUCTION
              </span>
              <span className="font-display text-[11px] font-extrabold leading-tight my-0.5 uppercase">
                FIRST LAUNCH
              </span>
              <span className="font-mono-tech text-[6.5px] tracking-widest uppercase">
                VERIFIED
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <p className="font-editorial text-xl sm:text-2xl text-[#15241f] leading-snug max-w-[20ch]">
            Built to share with the world.
          </p>
          <span className="font-mono-tech text-xs text-[#15241f]/75 hidden sm:inline">
            explore →
          </span>
        </div>
      </div>

      {/* RIGHT PAGE: Charcoal Paper + Shipping Label & ADMIT ONE Ticket */}
      <div className="paper-charcoal spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full text-[#f3eee4] relative">
        {/* Top-right Scalloped Postage Stamp */}
        <div className="hidden sm:block absolute top-3.5 right-4 rotate-3">
          <PostageStampFrame
            className="w-[68px] h-[86px]"
            innerClassName="p-1.5 bg-[#f7f2e6] text-[#1c1b18]"
          >
            <div className="flex justify-between font-mono-tech text-[7px] font-bold">
              <span>06</span>
              <span>26</span>
            </div>
            <div className="my-auto text-center">
              <div className="w-7 h-7 mx-auto rounded-full bg-[#3c50dc] flex items-center justify-center text-[#f4d03f] font-display text-xs font-extrabold">
                ★
              </div>
            </div>
            <div className="font-display text-[9px] font-extrabold text-center tracking-wider">
              SHIPPED
            </div>
          </PostageStampFrame>
        </div>

        <div className="pr-0 sm:pr-14">
          {/* Crisp White Shipping Label Card */}
          <div className="bg-[#f3eee4] text-[#1c1b18] p-3.5 sm:p-4 rounded-xs shadow-lg border border-white/15">
            <div className="font-mono-tech text-[9px] tracking-[0.16em] text-[#665f54] uppercase">
              SHIPPED TO
            </div>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-2xl sm:text-[26px] font-extrabold text-[#1c1b18] hover:text-[#2c4099] transition-colors mt-0.5"
            >
              <span>github.com/ThinkYuvraj</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <div className="text-[11px] text-[#4e493f] mt-0.5">
              Live production URLs across Vercel, Render &amp; custom domains.
            </div>
          </div>

          {/* Clean Live Deployment List */}
          <div className="mt-3.5 space-y-1 pr-0 sm:pr-12">
            {liveLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-2 py-1.5 border-b border-white/12 hover:border-[#6dd2b8] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13px] font-semibold text-white group-hover:text-[#6dd2b8] transition-colors truncate">
                    {item.name}
                  </div>
                  <div className="font-mono-tech text-[9.5px] text-white/60 truncate">
                    {item.host}
                  </div>
                </div>
                <ExternalLink
                  className="w-3.5 h-3.5 text-white/55 group-hover:text-[#6dd2b8] shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Tilted ADMIT ONE Ticket Stub neatly inside page bounds */}
        <div className="hidden sm:block absolute bottom-3 right-3 w-24 z-20 pointer-events-none">
          <AdmitOneTicket />
        </div>

        <div className="mt-2 font-mono-tech text-[10px] text-white/60">
          CLICK ANY DEPLOYMENT TO OPEN LIVE
        </div>
      </div>
    </div>
  );
};

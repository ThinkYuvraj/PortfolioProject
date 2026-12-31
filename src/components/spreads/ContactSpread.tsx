import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { IDENTITY } from '../../data/portfolioData';

interface ContactSpreadProps {
  onOpenContactModal: () => void;
}

export const ContactSpread: React.FC<ContactSpreadProps> = ({ onOpenContactModal }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#f3eee4]">
      {/* LEFT PAGE: Availability & Collaboration */}
      <div className="paper-cream spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[420px] lg:min-h-0 lg:h-full border-b lg:border-b-0 lg:border-r border-black/10 text-[#1c1b18]">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="bg-[#1b1a17] text-[#f3eee4] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest">
              № 07
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#3c3932] uppercase">
              AVAILABILITY & ROLES
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1c1b18] leading-[0.95]">
            Open For
            <br />
            <span className="text-[#2c4099]">Next Chapter</span>
          </h2>

          <div className="mt-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-900/10 border border-emerald-800/20 text-emerald-900 text-[11px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>{IDENTITY.availability}</span>
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="p-3 rounded-sm bg-white/60 border border-black/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1c1b18]">Full-Time Engineering</span>
                <span className="font-mono-tech text-[9.5px] text-[#2c4099] uppercase">
                  Primary
                </span>
              </div>
              <p className="text-[11.5px] text-[#454038] mt-1 leading-snug">
                Full-stack & backend systems across React, TypeScript, Node.js, PostgreSQL, and AWS.
              </p>
            </div>

            <div className="p-3 rounded-sm bg-white/60 border border-black/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1c1b18]">Product & MVP Builds</span>
                <span className="font-mono-tech text-[9.5px] text-[#595348] uppercase">
                  Freelance
                </span>
              </div>
              <p className="text-[11.5px] text-[#454038] mt-1 leading-snug">
                Zero-to-one web applications, interactive UIs, real-time features, and cloud deployments.
              </p>
            </div>

            <div className="p-3 rounded-sm bg-white/60 border border-black/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1c1b18]">Technical Collaboration</span>
                <span className="font-mono-tech text-[9.5px] text-[#595348] uppercase">
                  Remote / Hybrid
                </span>
              </div>
              <p className="text-[11.5px] text-[#454038] mt-1 leading-snug">
                AI workflows, RAG pipelines, and performance-focused frontend architecture.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-black/12 flex items-center justify-between font-mono-tech text-[9.5px] tracking-[0.14em] text-[#595348] uppercase">
          <span>Response &lt; 24h</span>
          <span>IST (UTC+5:30)</span>
        </div>
      </div>

      {/* RIGHT PAGE: Warm Cream Action Page ("What Will We Build Next?") */}
      <div className="paper-cream spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[460px] lg:min-h-0 lg:h-full text-[#1c1b18]">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-[#1c1b18] leading-snug">
            What Will We
            <br />
            Build Next?
          </h2>
          <div className="text-right shrink-0">
            <div className="font-sans text-sm font-semibold text-[#1c1b18]">Noida, India</div>
            <div className="font-mono-tech text-xs text-[#595348]">2026–2027</div>
          </div>
        </div>

        {/* Halftone Portrait Card Graphic */}
        <div className="my-3 py-2.5 px-4 bg-[#e7dccb]/75 border border-black/10 rounded-sm flex items-center justify-center">
          <img
            src="/assets/halftone-portrait.png"
            alt={IDENTITY.name}
            className="w-36 h-36 object-cover object-top mix-blend-multiply rounded-sm"
          />
        </div>

        {/* Direct Contact Actions */}
        <div className="space-y-2 border-t border-black/12 pt-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-2 font-medium text-[#1c1b18] hover:text-[#2c4099] transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{IDENTITY.email}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(IDENTITY.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-1 rounded bg-black/5 hover:bg-black/10 cursor-pointer shrink-0"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <a
                href={`tel:${IDENTITY.phone}`}
                className="inline-flex items-center gap-2 font-medium text-[#1c1b18] hover:text-[#2c4099] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="font-mono-tech">{IDENTITY.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(IDENTITY.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-1 rounded bg-black/5 hover:bg-black/10 cursor-pointer shrink-0"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2c4099] hover:underline"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1c1b18] hover:underline"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

        {/* Primary Action Button */}
        <button
          type="button"
          onClick={onOpenContactModal}
          className="mt-4 w-full bg-[#191816] hover:bg-[#2c4099] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer rounded-sm"
        >
          <span>Send a message or book a call</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

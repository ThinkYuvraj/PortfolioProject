import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { IDENTITY } from '../../data/portfolioData';
import { DotMatrixEmblem } from '../PassportArt';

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
    <div className="relative w-full max-w-[920px] lg:h-[560px] mx-auto flex items-center justify-center">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0 w-full">
        {/* LEFT: Back of the Blue Leather Passport */}
        <div className="relative w-[300px] sm:w-[390px] lg:w-[460px] h-[440px] sm:h-[510px] lg:h-[560px] rounded-r-md rounded-l-2xl leather-cover p-7 flex flex-col justify-between shrink-0">
          {/* Right Spine Stitching */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 right-4 w-[2px] bg-black/25 shadow-[-1px_0_0_rgba(255,255,255,0.14)]"
          />
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 right-7 border-r border-dashed border-white/20"
          />

          <div className="font-mono-tech text-[9px] tracking-[0.2em] text-white/45 uppercase">
            NOIDA · UTTAR PRADESH
          </div>

          <div className="my-auto mx-auto w-36 sm:w-40">
            <DotMatrixEmblem variant="back" className="w-full h-auto" />
          </div>

          <div className="text-center pr-4">
            <div className="font-mono-tech text-[9.5px] tracking-[0.24em] text-white/55 uppercase">
              YUVRAJ SINGH · ENGINEER PASSPORT
            </div>
          </div>
        </div>

        {/* RIGHT: Warm Cream Action Card ("What Will We Build Next?") */}
        <div className="w-full max-w-[400px] lg:-ml-4 bg-[#efe5d5] text-[#1c1b18] p-6 sm:p-7 rounded-sm shadow-[0_24px_45px_-12px_rgba(6,20,12,0.55)] border border-black/10 z-10">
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

          {/* Interactive Dot-Matrix Card Graphic */}
          <div className="my-5 py-3 px-4 bg-[#e7dccb] border border-black/10 flex items-center justify-center">
            <DotMatrixEmblem variant="dark-card" className="w-44 h-auto" />
          </div>

          {/* Direct Contact Actions */}
          <div className="space-y-2.5 border-t border-black/12 pt-4">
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
            className="mt-5 w-full bg-[#191816] hover:bg-[#2c4099] text-white px-4 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer"
          >
            <span>Send a message or book a call</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

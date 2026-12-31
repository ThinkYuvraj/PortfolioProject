import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText, Mail, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, IDENTITY } from '../data/portfolioData';
import { DragToConfirm } from './DragToConfirm';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose, onOpenResume }) => {
  const [tab, setTab] = useState<'message' | 'resume'>('message');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Full-Time Engineering Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const sendEmailDraft = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return false;
    }
    const subject = encodeURIComponent(`[Portfolio] ${inquiryType} — ${senderName || 'Hello'}`);
    const body = encodeURIComponent(
      `Hi Yuvraj,\n\n${message}\n\nFrom: ${senderName}\nEmail: ${senderEmail}`
    );
    window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendEmailDraft();
  };

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked fallback
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl paper-cream rounded-xl border border-black/15 shadow-2xl p-6 sm:p-7 text-[#1c1b18] max-h-[90vh] overflow-y-auto animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#5c554b] uppercase">
              {IDENTITY.location} · {IDENTITY.availability}
            </div>
            <h3
              id="contact-modal-title"
              className="font-display text-3xl font-extrabold text-[#1c1b18] uppercase tracking-tight mt-1"
            >
              Connect with {IDENTITY.shortName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 rounded-lg flex items-center justify-center bg-black/5 hover:bg-black/10 text-[#1c1b18] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="mt-4 inline-flex items-center gap-1 p-1 bg-[#e5dfd2] rounded-lg">
          <button
            type="button"
            onClick={() => setTab('message')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'message'
                ? 'bg-[#1c1b18] text-white'
                : 'text-[#3a362f] hover:text-[#1c1b18]'
            }`}
          >
            Send a Message
          </button>
          <button
            type="button"
            onClick={() => setTab('resume')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'resume'
                ? 'bg-[#1c1b18] text-white'
                : 'text-[#3a362f] hover:text-[#1c1b18]'
            }`}
          >
            1-Page Resume Brief
          </button>
        </div>

        {tab === 'message' ? (
          <form ref={formRef} onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#554f46] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 text-sm bg-white border border-black/15 rounded-lg focus:outline-2 focus:outline-[#2c4099]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#554f46] mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3 py-2 text-sm bg-white border border-black/15 rounded-lg focus:outline-2 focus:outline-[#2c4099]"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#554f46] mb-1">
                Topic
              </label>
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-black/15 rounded-lg focus:outline-2 focus:outline-[#2c4099]"
              >
                <option>Full-Time Engineering Role</option>
                <option>Web / App Freelance Build</option>
                <option>Technical Collaboration</option>
              </select>
            </div>

            <div>
              <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#554f46] mb-1">
                Message
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, timeline, or what you'd like to build..."
                className="w-full px-3 py-2 text-sm bg-white border border-black/15 rounded-lg focus:outline-2 focus:outline-[#2c4099]"
              />
            </div>

            {submitted && (
              <div className="text-xs text-emerald-800 bg-emerald-100 border border-emerald-300 px-3 py-2 rounded-lg">
                Email draft opened in your mail client. You can also copy{' '}
                <strong className="font-mono-tech">{IDENTITY.email}</strong> below.
              </div>
            )}

            <div className="pt-2 space-y-3">
              <DragToConfirm
                onConfirm={sendEmailDraft}
                label="Drag to confirm"
                confirmedLabel="Email draft opened"
                resetKey={open}
              />

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={copyDirectEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3b3730] hover:text-[#2c4099] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied {IDENTITY.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy {IDENTITY.email}</span>
                    </>
                  )}
                </button>
                <span className="font-mono-tech text-[10px] text-[#5c554b] uppercase tracking-wider">
                  Slide right to send
                </span>
              </div>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4 text-xs sm:text-sm">
            <div className="bg-white/75 border border-black/10 p-4 rounded-lg">
              <div className="font-bold text-[#1c1b18]">
                {IDENTITY.name} — {IDENTITY.role}
              </div>
              <div className="text-xs text-[#4a453d] mt-1">
                {IDENTITY.email} · {IDENTITY.phone} · Noida, India
              </div>
              <p className="text-xs text-[#2b2822] mt-2 leading-relaxed">{IDENTITY.summary}</p>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#5c554b] uppercase mb-2">
                EXPERIENCE
              </div>
              <div className="space-y-2.5">
                {EXPERIENCES.slice(0, 3).map((exp) => (
                  <div key={exp.id} className="border-b border-black/10 pb-2">
                    <div className="flex justify-between gap-2 font-semibold text-xs text-[#1c1b18]">
                      <span>
                        {exp.role} · {exp.company}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#5c554b] shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs text-[#3b3730] mt-0.5">{exp.bullets[0]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#5c554b] uppercase mb-1.5">
                  EDUCATION
                </div>
                {EDUCATION.map((e) => (
                  <div key={e.id} className="text-xs mb-1.5">
                    <div className="font-semibold text-[#1c1b18]">{e.institution}</div>
                    <div className="text-[#4a453d]">
                      {e.degree} · {e.score}
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#5c554b] uppercase mb-1.5">
                  CERTIFICATIONS
                </div>
                {CERTIFICATIONS.map((c) => (
                  <div key={c.id} className="text-xs mb-1.5">
                    <div className="font-semibold text-[#1c1b18]">{c.title}</div>
                    <div className="text-[#4a453d]">
                      {c.issuer} · {c.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 bg-[#2c4099] hover:bg-[#22327a] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Full Resume Reader</span>
                </button>
              )}
              <a
                href={`mailto:${IDENTITY.email}?subject=Opportunity%20for%20Yuvraj%20Singh`}
                className="inline-flex items-center gap-2 bg-[#1c1b18] hover:bg-[#2c4099] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Request PDF Resume</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

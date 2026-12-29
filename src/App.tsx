import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Share2, Check } from 'lucide-react';
import { CuttingMatBackdrop } from './components/CuttingMatBackdrop';
import { CoverSpread } from './components/spreads/CoverSpread';
import { ProfileSpread } from './components/spreads/ProfileSpread';
import { JourneySpread } from './components/spreads/JourneySpread';
import { ProjectsSpread } from './components/spreads/ProjectsSpread';
import { CraftSpread } from './components/spreads/CraftSpread';
import { DeploymentsSpread } from './components/spreads/DeploymentsSpread';
import { NumbersSpread } from './components/spreads/NumbersSpread';
import { ContactSpread } from './components/spreads/ContactSpread';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { IDENTITY, ProjectItem } from './data/portfolioData';

const SPREADS = [
  { id: 0, label: 'Cover' },
  { id: 1, label: 'Profile' },
  { id: 2, label: 'Journey' },
  { id: 3, label: 'Projects' },
  { id: 4, label: 'Skills' },
  { id: 5, label: 'Live' },
  { id: 6, label: 'Numbers' },
  { id: 7, label: 'Contact' },
] as const;

interface FlipState {
  from: number;
  to: number;
  dir: 'next' | 'prev';
  id: number;
  durationMs: number;
}

function getInitialPage(): number {
  const params = new URLSearchParams(window.location.search);
  const raw = Number(params.get('page'));
  if (!Number.isNaN(raw) && raw >= 0 && raw < SPREADS.length) {
    return raw;
  }
  return 0;
}

/**
 * Checks if an element or its ancestors (up to root) can still scroll vertically
 * in the requested direction before triggering a notebook page turn.
 */
function canAncestorScroll(target: EventTarget | null, deltaY: number): boolean {
  let el = target as HTMLElement | null;
  while (el && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 2;

    if (isScrollable) {
      if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) {
        return true;
      }
      if (deltaY < 0 && el.scrollTop > 2) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

function isInnerSpread(idx: number): boolean {
  return idx >= 1 && idx <= 6;
}

export default function App() {
  const [page, setPage] = useState<number>(getInitialPage);
  const [flipDir, setFlipDir] = useState<'next' | 'prev'>('next');
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  const pageRef = useRef(page);
  pageRef.current = page;

  const targetPageRef = useRef(page);
  const flipIdRef = useRef(0);
  const flipTimerRef = useRef<number | null>(null);

  const scrollLockUntilRef = useRef(0);
  const wheelDeltaAccRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchTargetRef = useRef<EventTarget | null>(null);

  const syncUrl = useCallback((clamped: number) => {
    const url = new URL(window.location.href);
    if (clamped === 0) {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', String(clamped));
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  const clearFlipTimer = useCallback(() => {
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
  }, []);

  const runLeafStep = useCallback(
    (from: number, finalTarget: number) => {
      const dir: 'next' | 'prev' = finalTarget > from ? 'next' : 'prev';
      const nextStep = from + (dir === 'next' ? 1 : -1);
      const remaining = Math.abs(finalTarget - nextStep);
      const durationMs = remaining > 0 ? 220 : Math.abs(finalTarget - from) === 1 ? 640 : 440;

      const id = ++flipIdRef.current;
      setFlipDir(dir);
      setPage(nextStep);
      pageRef.current = nextStep;
      setFlipState({ from, to: nextStep, dir, id, durationMs });

      clearFlipTimer();
      flipTimerRef.current = window.setTimeout(() => {
        flipTimerRef.current = null;
        if (nextStep !== targetPageRef.current && isInnerSpread(targetPageRef.current)) {
          runLeafStep(nextStep, targetPageRef.current);
        } else {
          setFlipState(null);
        }
      }, durationMs + 16);
    },
    [clearFlipTimer]
  );

  const navigateTo = useCallback(
    (nextPage: number) => {
      const current = pageRef.current;
      const clamped = Math.max(0, Math.min(SPREADS.length - 1, nextPage));
      if (clamped === current && targetPageRef.current === clamped) return;

      targetPageRef.current = clamped;
      syncUrl(clamped);

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

      if (!reducedMotion && isDesktop && isInnerSpread(current) && isInnerSpread(clamped)) {
        runLeafStep(current, clamped);
        return;
      }

      clearFlipTimer();
      setFlipState(null);
      setFlipDir(clamped > current ? 'next' : 'prev');
      setPage(clamped);
      pageRef.current = clamped;
    },
    [clearFlipTimer, runLeafStep, syncUrl]
  );

  useEffect(() => {
    return () => clearFlipTimer();
  }, [clearFlipTimer]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeProject || contactOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        navigateTo(pageRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        navigateTo(pageRef.current - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, contactOpen, navigateTo]);

  // Mouse wheel & trackpad scroll-to-flip
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (activeProject || contactOpen) return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 4) return;

      // Let inner scrollable panels (or tall mobile viewports) scroll first
      if (canAncestorScroll(e.target, delta)) return;

      const atFirst = pageRef.current === 0 && delta < 0;
      const atLast = pageRef.current === SPREADS.length - 1 && delta > 0;
      if (atFirst || atLast) return;

      e.preventDefault();

      const now = Date.now();
      if (now < scrollLockUntilRef.current) return;

      wheelDeltaAccRef.current += delta;

      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelDeltaAccRef.current = 0;
      }, 180);

      if (Math.abs(wheelDeltaAccRef.current) >= 40) {
        const step = wheelDeltaAccRef.current > 0 ? 1 : -1;
        wheelDeltaAccRef.current = 0;
        scrollLockUntilRef.current = now + 660;
        navigateTo(pageRef.current + step);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, [activeProject, contactOpen, navigateTo]);

  // Touch vertical swipe-to-flip on mobile/tablets
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (activeProject || contactOpen) return;
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchTargetRef.current = e.target;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (activeProject || contactOpen) return;
      if (touchStartYRef.current === null || e.changedTouches.length !== 1) return;

      const diffY = touchStartYRef.current - e.changedTouches[0].clientY;
      const target = touchTargetRef.current;
      touchStartYRef.current = null;
      touchTargetRef.current = null;

      if (Math.abs(diffY) < 52) return;
      if (canAncestorScroll(target, diffY)) return;

      const now = Date.now();
      if (now < scrollLockUntilRef.current) return;
      scrollLockUntilRef.current = now + 520;

      navigateTo(pageRef.current + (diffY > 0 ? 1 : -1));
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeProject, contactOpen, navigateTo]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2000);
    } catch {
      setSharedCopied(false);
    }
  };

  const renderInnerSpread = (idx: number) => {
    switch (idx) {
      case 1:
        return <ProfileSpread />;
      case 2:
        return <JourneySpread />;
      case 3:
        return <ProjectsSpread onSelectProject={setActiveProject} />;
      case 4:
        return <CraftSpread />;
      case 5:
        return <DeploymentsSpread />;
      case 6:
        return <NumbersSpread />;
      default:
        return null;
    }
  };

  const navItems = [
    { label: 'Profile', page: 1 },
    { label: 'Journey', page: 2 },
    { label: 'Projects', page: 3 },
    { label: 'Skills', page: 4 },
    { label: 'Live', page: 5 },
  ];

  const renderNotebookStage = () => {
    if (page === 0) {
      return (
        <div
          key="cover-0"
          className={`w-full flex items-center justify-center ${
            flipDir === 'next' ? 'animate-card-next' : 'animate-card-prev'
          }`}
        >
          <CoverSpread onOpenPassport={() => navigateTo(1)} />
        </div>
      );
    }

    if (page === 7) {
      return (
        <div
          key="contact-7"
          className={`w-full flex items-center justify-center ${
            flipDir === 'next' ? 'animate-card-next' : 'animate-card-prev'
          }`}
        >
          <ContactSpread onOpenContactModal={() => setContactOpen(true)} />
        </div>
      );
    }

    // Open notebook spreads 1..6 inside stationary uniform 920px x 560px cobalt leather casing
    const isFlipping = flipState !== null;
    const staticLeftIdx =
      flipState !== null ? (flipState.dir === 'next' ? flipState.from : flipState.to) : page;
    const staticRightIdx =
      flipState !== null ? (flipState.dir === 'next' ? flipState.to : flipState.from) : page;
    const leafFrontIdx = flipState !== null ? flipState.from : page;
    const leafBackIdx = flipState !== null ? flipState.to : page;

    return (
      <div
        className={`w-full max-w-[920px] lg:h-[560px] mx-auto bg-[#2c4099] p-2 sm:p-2.5 rounded-2xl shadow-[0_28px_50px_-14px_rgba(6,22,12,0.68)] ${
          !isFlipping && (flipDir === 'next' ? 'animate-card-next' : 'animate-card-prev')
        }`}
      >
        <div className="relative w-full lg:h-full rounded-xl overflow-hidden bg-[#f3eee4] book-perspective">
          {/* Interactive Spread Layer (visible cleanly when settled, and on mobile/tablet) */}
          <div
            key={`mobile-spread-${page}`}
            className={`w-full lg:h-full ${isFlipping ? 'lg:opacity-0 lg:pointer-events-none' : ''} ${
              flipDir === 'next' ? 'animate-card-next lg:animate-none' : 'animate-card-prev lg:animate-none'
            }`}
          >
            {renderInnerSpread(page)}
          </div>

          {/* Desktop 3D Physical Page-Turn Layer */}
          {flipState && (
            <div
              key={flipState.id}
              aria-hidden="true"
              style={
                {
                  '--flip-duration': `${flipState.durationMs}ms`,
                } as React.CSSProperties
              }
              className="hidden lg:block absolute inset-0 z-20 pointer-events-none book-perspective"
            >
              {/* Static Base Left Half */}
              <div className="absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden">
                <div className="w-[200%] h-full">{renderInnerSpread(staticLeftIdx)}</div>
                <div
                  className={`absolute inset-0 bg-gradient-to-l from-black/45 via-black/15 to-transparent ${
                    flipState.dir === 'next' ? 'animate-under-settle' : 'animate-under-reveal'
                  }`}
                />
              </div>

              {/* Static Base Right Half */}
              <div className="absolute top-0 bottom-0 right-0 w-1/2 overflow-hidden">
                <div className="w-[200%] h-full -translate-x-1/2">
                  {renderInnerSpread(staticRightIdx)}
                </div>
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent ${
                    flipState.dir === 'next' ? 'animate-under-reveal' : 'animate-under-settle'
                  }`}
                />
              </div>

              {/* Turning 3D Paper Leaf hinged on the center spine */}
              <div
                className={`absolute top-0 bottom-0 w-1/2 preserve-3d ${
                  flipState.dir === 'next'
                    ? 'left-1/2 origin-left animate-leaf-next'
                    : 'left-0 origin-right animate-leaf-prev'
                }`}
              >
                {/* Front Face (outgoing page half) */}
                <div className="absolute inset-0 backface-hidden overflow-hidden">
                  <div
                    className={`w-[200%] h-full ${
                      flipState.dir === 'next' ? '-translate-x-1/2' : ''
                    }`}
                  >
                    {renderInnerSpread(leafFrontIdx)}
                  </div>
                  {/* Paper curl highlight & edge shading */}
                  <div
                    className={`absolute inset-0 animate-curl-front ${
                      flipState.dir === 'next'
                        ? 'bg-gradient-to-r from-black/30 via-white/25 to-black/10 border-r border-black/15'
                        : 'bg-gradient-to-l from-black/30 via-white/25 to-black/10 border-l border-black/15'
                    }`}
                  />
                </div>

                {/* Back Face (incoming opposing page half) */}
                <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] overflow-hidden">
                  <div
                    className={`w-[200%] h-full ${
                      flipState.dir === 'next' ? '' : '-translate-x-1/2'
                    }`}
                  >
                    {renderInnerSpread(leafBackIdx)}
                  </div>
                  {/* Paper curl highlight & edge shading */}
                  <div
                    className={`absolute inset-0 animate-curl-back ${
                      flipState.dir === 'next'
                        ? 'bg-gradient-to-l from-black/25 via-white/20 to-black/10 border-l border-black/15'
                        : 'bg-gradient-to-r from-black/25 via-white/20 to-black/10 border-r border-black/15'
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Persistent Center Spine Crease Shadow on Open Notebook */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-7 z-30 bg-gradient-to-r from-transparent via-black/20 to-transparent"
          />
        </div>
      </div>
    );
  };

  return (
    <CuttingMatBackdrop>
      {/* Top Bar: Clean 3-Zone Contract */}
      <header className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 pt-5 sm:pt-7 pb-2 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigateTo(0)}
          className="font-display text-xl sm:text-2xl font-extrabold tracking-wide text-white uppercase hover:text-[#f4d03f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {IDENTITY.name}
        </button>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav aria-label="Passport chapters" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const active = page === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigateTo(item.page)}
                className={`text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                  active
                    ? 'text-white border-b-2 border-[#f4d03f]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="px-4 py-2 text-xs sm:text-sm font-semibold bg-[#181a17]/85 hover:bg-[#181a17] active:scale-95 text-white rounded-full border border-white/15 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </div>
      </header>

      {/* Main Passport Stage + Edge Flip Arrows */}
      <main className="relative flex-1 flex items-center justify-center px-4 sm:px-16 lg:px-20 py-4">
        {/* Previous Spread Button */}
        {page > 0 && (
          <button
            type="button"
            onClick={() => navigateTo(page - 1)}
            aria-label="Previous passport page"
            className="hidden sm:flex fixed left-5 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#16271d]/80 hover:bg-[#16271d] text-white border border-white/15 items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {/* Next Spread Button */}
        {page < SPREADS.length - 1 && (
          <button
            type="button"
            onClick={() => navigateTo(page + 1)}
            aria-label="Next passport page"
            className="hidden sm:flex fixed right-5 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#16271d]/80 hover:bg-[#16271d] text-white border border-white/15 items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="w-full flex items-center justify-center">{renderNotebookStage()}</div>
      </main>

      {/* Bottom Cutting Mat Controls & Page Stepper */}
      <footer className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 pb-5 sm:pb-7 pt-2 flex flex-wrap items-center justify-between gap-4">
        <div className="font-mono-tech text-[11px] tracking-[0.16em] text-white/75 uppercase">
          {SPREADS[page].label} · {page + 1} / {SPREADS.length} · Scroll to flip
        </div>

        {/* Interactive Mobile/Desktop Page Stepper */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo(page - 1)}
            disabled={page === 0}
            aria-label="Previous page"
            className="sm:hidden w-10 h-10 rounded-full bg-black/35 text-white disabled:opacity-30 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5 bg-black/25 px-3 py-1.5 rounded-full border border-white/10">
            {SPREADS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => navigateTo(s.id)}
                aria-label={`Go to ${s.label}`}
                title={s.label}
                className={`h-2 rounded-full transition-all duration-300 ease-out cursor-pointer ${
                  page === s.id
                    ? 'w-6 bg-[#f4d03f]'
                    : 'w-2 bg-white/40 hover:bg-white/75 hover:scale-125'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigateTo(page + 1)}
            disabled={page === SPREADS.length - 1}
            aria-label="Next page"
            className="sm:hidden w-10 h-10 rounded-full bg-black/35 text-white disabled:opacity-30 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#16271d]/75 hover:bg-[#16271d] active:scale-95 text-white/90 text-xs font-medium border border-white/15 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
        >
          {sharedCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#6dd2b8]" aria-hidden="true" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share</span>
            </>
          )}
        </button>
      </footer>

      {/* Modals */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </CuttingMatBackdrop>
  );
}

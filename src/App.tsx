import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Share, Check } from 'lucide-react';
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
import { BottomNavbar } from './components/BottomNavbar';
import { ResumeReaderModal } from './components/ResumeReaderModal';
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

function isBookPage(idx: number): boolean {
  return idx >= 0 && idx <= 7;
}

export default function App() {
  const [page, setPage] = useState<number>(getInitialPage);
  const [flipDir, setFlipDir] = useState<'next' | 'prev'>('next');
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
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
      const isCoverFlip = from === 0 || nextStep === 0;
      const durationMs =
        remaining > 0 ? 200 : isCoverFlip ? 820 : Math.abs(finalTarget - from) === 1 ? 560 : 400;

      const id = ++flipIdRef.current;
      setFlipDir(dir);
      setPage(nextStep);
      pageRef.current = nextStep;
      setFlipState({ from, to: nextStep, dir, id, durationMs });

      clearFlipTimer();
      flipTimerRef.current = window.setTimeout(() => {
        flipTimerRef.current = null;
        if (nextStep !== targetPageRef.current && isBookPage(targetPageRef.current)) {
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

      if (!reducedMotion && isBookPage(current) && isBookPage(clamped)) {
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
      if (activeProject || contactOpen || resumeOpen) return;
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
  }, [activeProject, contactOpen, resumeOpen, navigateTo]);

  // Mouse wheel & trackpad scroll-to-flip
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (activeProject || contactOpen || resumeOpen) return;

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

      if (Math.abs(wheelDeltaAccRef.current) >= 32) {
        const step = wheelDeltaAccRef.current > 0 ? 1 : -1;
        wheelDeltaAccRef.current = 0;
        scrollLockUntilRef.current = now + 540;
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
  }, [activeProject, contactOpen, resumeOpen, navigateTo]);

  // Touch vertical swipe-to-flip on mobile/tablets
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (activeProject || contactOpen || resumeOpen) return;
      if (e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchTargetRef.current = e.target;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (activeProject || contactOpen || resumeOpen) return;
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
  }, [activeProject, contactOpen, resumeOpen, navigateTo]);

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
      case 7:
        return <ContactSpread onOpenContactModal={() => setContactOpen(true)} />;
      default:
        return null;
    }
  };

  const renderBookFace = (idx: number) => {
    if (idx === 0) {
      return (
        <div className="w-full h-full flex bg-transparent">
          <div className="w-1/2 h-full bg-transparent" />
          <div className="relative w-1/2 h-full leather-cover rounded-l-md rounded-r-2xl p-6 sm:p-8 flex flex-col justify-between text-white overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-3.5 w-[2px] bg-black/25 shadow-[1px_0_0_rgba(255,255,255,0.14)]"
            />
            <div
              aria-hidden="true"
              className="absolute top-4 bottom-4 left-6 border-l border-dashed border-white/25"
            />
            <div className="pl-5 flex items-start justify-between text-white/85">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                {IDENTITY.role}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em]">2026</span>
            </div>
            <div className="pl-5 flex flex-col items-center text-center my-auto">
              <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-[0.04em] text-[#eef2ff] leading-[0.95] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] uppercase">
                ENGINEER
                <br />
                PASSPORT
              </div>
              <div className="my-5 sm:my-6 w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden">
                <img
                  src="/assets/halftone-portrait.png"
                  alt={IDENTITY.name}
                  className="w-full h-full object-cover object-top invert contrast-125 mix-blend-screen opacity-95"
                />
              </div>
            </div>
            <div className="pl-5 flex items-end justify-between">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-white/75 uppercase">
                  NOIDA · INDIA
                </div>
                <div className="font-display text-2xl font-extrabold tracking-wide text-white uppercase mt-0.5">
                  {IDENTITY.name}
                </div>
              </div>
              <span className="text-xs font-medium text-white/90">Open →</span>
            </div>
          </div>
        </div>
      );
    }
    return renderInnerSpread(idx);
  };

  const renderNotebookStage = () => {
    if (page === 0 && !flipState) {
      return (
        <div key="cover-0" className="w-full flex items-center justify-center">
          <CoverSpread onOpenPassport={() => navigateTo(1)} />
        </div>
      );
    }

    // Open notebook spreads 1..7 (and 0 <-> 1 cover flip) inside stationary 920px x 560px casing
    const isFlipping = flipState !== null;
    const staticLeftIdx =
      flipState !== null ? (flipState.dir === 'next' ? flipState.from : flipState.to) : page;
    const staticRightIdx =
      flipState !== null ? (flipState.dir === 'next' ? flipState.to : flipState.from) : page;
    const leafFrontIdx = flipState !== null ? flipState.from : page;
    const leafBackIdx = flipState !== null ? flipState.to : page;

    const mobileBaseIdx =
      flipState !== null ? (flipState.dir === 'next' ? flipState.to : flipState.from) : page;
    const mobileTurningIdx =
      flipState !== null ? (flipState.dir === 'next' ? flipState.from : flipState.to) : page;

    const isCoverTransition =
      flipState !== null && (flipState.from === 0 || flipState.to === 0);

    return (
      <div
        style={
          flipState
            ? ({ '--flip-duration': `${flipState.durationMs}ms` } as React.CSSProperties)
            : undefined
        }
        className={`w-full max-w-[920px] lg:h-[560px] mx-auto rounded-2xl ${
          isCoverTransition
            ? `p-0 bg-transparent shadow-none ${
                flipState?.dir === 'next' ? 'lg:animate-book-open-shift' : 'lg:animate-book-close-shift'
              }`
            : 'p-2 sm:p-2.5 bg-[#2c4099] pbr-book-shadow'
        }`}
      >
        <div
          className={`relative w-full lg:h-full rounded-xl book-perspective ${
            isFlipping || page === 2 ? 'overflow-visible' : 'overflow-hidden'
          } ${isCoverTransition ? 'bg-transparent' : 'bg-[#f3eee4]'}`}
        >
          {/* Interactive Spread Layer (stationary book casing; inner paper settles cleanly) */}
          <div
            key={`spread-base-${isFlipping ? mobileBaseIdx : page}`}
            className={`w-full lg:h-full ${isFlipping ? 'lg:opacity-0 lg:pointer-events-none' : ''}`}
          >
            {isFlipping && mobileBaseIdx === 0 ? (
              <CoverSpread onOpenPassport={() => navigateTo(1)} />
            ) : (
              renderInnerSpread(isFlipping ? mobileBaseIdx : page)
            )}
          </div>

          {/* Mobile / Tablet Single-Page Copy/Notebook Flip Layer (hinged on left spine) */}
          {flipState && (
            <div
              key={`copy-${flipState.id}`}
              aria-hidden="true"
              style={
                {
                  '--flip-duration': `${flipState.durationMs}ms`,
                } as React.CSSProperties
              }
              className={`lg:hidden absolute inset-0 z-20 pointer-events-none overflow-hidden bg-[#f3eee4] ${
                flipState.dir === 'next' ? 'animate-copy-next' : 'animate-copy-prev'
              }`}
            >
              {mobileTurningIdx === 0 ? (
                <div className="w-full h-full flex items-center justify-center bg-[#255a3b]">
                  <CoverSpread onOpenPassport={() => navigateTo(1)} />
                </div>
              ) : (
                renderInnerSpread(mobileTurningIdx)
              )}
              <div
                className={`absolute inset-0 pointer-events-none ${
                  flipState.dir === 'next'
                    ? 'bg-gradient-to-r from-black/15 via-white/15 to-transparent'
                    : 'bg-gradient-to-l from-black/15 via-white/15 to-transparent'
                }`}
              />
            </div>
          )}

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
              <div
                className={`absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden ${
                  isCoverTransition && staticLeftIdx !== 0
                    ? 'p-2 sm:p-2.5 pr-0 bg-[#2c4099] rounded-l-2xl'
                    : ''
                }`}
              >
                <div
                  className={`w-[200%] h-full ${
                    isCoverTransition && staticLeftIdx !== 0 ? 'rounded-l-xl overflow-hidden' : ''
                  }`}
                >
                  {renderBookFace(staticLeftIdx)}
                </div>
                {staticLeftIdx !== 0 && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-l from-black/18 via-black/5 to-transparent ${
                      flipState.dir === 'next' ? 'animate-under-settle' : 'animate-under-reveal'
                    }`}
                  />
                )}
              </div>

              {/* Static Base Right Half */}
              <div
                className={`absolute top-0 bottom-0 right-0 w-1/2 overflow-hidden ${
                  isCoverTransition && staticRightIdx !== 0
                    ? 'p-2 sm:p-2.5 pl-0 bg-[#2c4099] rounded-r-2xl'
                    : ''
                }`}
              >
                <div
                  className={`w-[200%] h-full -translate-x-1/2 ${
                    isCoverTransition && staticRightIdx !== 0 ? 'rounded-r-xl overflow-hidden' : ''
                  }`}
                >
                  {renderBookFace(staticRightIdx)}
                </div>
                {staticRightIdx !== 0 && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-black/18 via-black/5 to-transparent ${
                      flipState.dir === 'next' ? 'animate-under-reveal' : 'animate-under-settle'
                    }`}
                  />
                )}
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
                <div
                  className={`absolute inset-0 backface-hidden overflow-hidden ${
                    isCoverTransition && leafFrontIdx !== 0
                      ? flipState.dir === 'next'
                        ? 'p-2 sm:p-2.5 pl-0 bg-[#2c4099] rounded-r-2xl'
                        : 'p-2 sm:p-2.5 pr-0 bg-[#2c4099] rounded-l-2xl'
                      : ''
                  }`}
                >
                  <div
                    className={`w-[200%] h-full ${
                      flipState.dir === 'next' ? '-translate-x-1/2' : ''
                    }`}
                  >
                    {renderBookFace(leafFrontIdx)}
                  </div>
                  {/* Paper curl highlight & edge shading */}
                  <div
                    className={`absolute inset-0 animate-curl-front ${
                      flipState.dir === 'next'
                        ? 'bg-gradient-to-r from-black/12 via-white/10 to-transparent'
                        : 'bg-gradient-to-l from-black/12 via-white/10 to-transparent'
                    }`}
                  />
                </div>

                {/* Back Face (incoming opposing page half) */}
                <div
                  className={`absolute inset-0 backface-hidden [transform:rotateY(180deg)] overflow-hidden ${
                    isCoverTransition && leafBackIdx !== 0
                      ? flipState.dir === 'next'
                        ? 'p-2 sm:p-2.5 pr-0 bg-[#2c4099] rounded-l-2xl'
                        : 'p-2 sm:p-2.5 pl-0 bg-[#2c4099] rounded-r-2xl'
                      : ''
                  }`}
                >
                  <div
                    className={`w-[200%] h-full ${
                      flipState.dir === 'next' ? '' : '-translate-x-1/2'
                    }`}
                  >
                    {renderBookFace(leafBackIdx)}
                  </div>
                  {/* Paper curl highlight & edge shading */}
                  <div
                    className={`absolute inset-0 animate-curl-back ${
                      flipState.dir === 'next'
                        ? 'bg-gradient-to-l from-black/12 via-white/10 to-transparent'
                        : 'bg-gradient-to-r from-black/12 via-white/10 to-transparent'
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Persistent Center Spine Crease Shadow on Open Notebook (behind turning leaf) */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 z-10 bg-gradient-to-r from-transparent via-black/12 to-transparent"
          />
        </div>
      </div>
    );
  };

  return (
    <CuttingMatBackdrop>
      {/* Top Bar: Positioned cleanly inside the cutting mat below the ruler ticks */}
      <header className="w-full max-w-[1280px] mx-auto px-6 sm:px-14 lg:px-16 pt-5 sm:pt-10 lg:pt-11 pb-0 flex items-center justify-between gap-8 shrink-0">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigateTo(0)}
          className="font-display text-xl sm:text-2xl font-extrabold tracking-wide text-white uppercase hover:text-[#f4d03f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {IDENTITY.name}
        </button>

        {/* Zone 2: Resume & Contact Actions */}
        <div className="shrink-0 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white/15 hover:bg-white/25 active:scale-95 text-white rounded-full border border-white/25 backdrop-blur-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume
          </button>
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
      <main className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-16 lg:px-20 py-2">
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

        <div className="w-full flex flex-col items-center justify-center">
          {renderNotebookStage()}

          {/* Satin Cutting-Mat Planar Reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none w-full flex justify-center -mt-1.5 overflow-hidden h-6 sm:h-7 planar-reflection-mask"
          >
            <div
              className={`h-10 rounded-t-2xl blur-[10px] opacity-30 transition-all duration-300 ${
                page === 0
                  ? 'w-[280px] sm:w-[370px] lg:w-[440px] bg-gradient-to-b from-[#3046a3] to-transparent'
                  : 'w-[90%] max-w-[900px] bg-gradient-to-b from-[#2c4099] via-[#e7dfd1]/45 to-transparent'
              }`}
            />
          </div>
        </div>
      </main>

      {/* Bottom Cutting Mat Controls & Liquid Glass Navbar */}
      <footer className="w-full max-w-[1280px] mx-auto px-4 sm:px-10 pb-3 sm:pb-5 pt-1 flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-4 shrink-0">
        <div className="order-2 lg:order-1 font-mono-tech text-[11px] tracking-[0.16em] text-white/75 uppercase">
          {SPREADS[page].label} · {page + 1} / {SPREADS.length} · Scroll to flip
        </div>

        {/* Liquid Glass Pill Navbar + Detached Search Button */}
        <div className="order-1 lg:order-2 flex items-center justify-center">
          <BottomNavbar
            currentPage={page}
            spreads={SPREADS}
            onNavigate={navigateTo}
            onSelectProject={setActiveProject}
          />
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="order-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/60 backdrop-blur-xl backdrop-saturate-150 text-[#141413] text-xs sm:text-sm font-medium transition-all duration-150 hover:scale-[1.03] active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.68) 0%, rgba(226,225,220,0.44) 55%, rgba(255,255,255,0.72) 100%)',
            boxShadow:
              'inset 0 1.5px 1px rgba(255,255,255,0.88), inset 0 -1px 2px rgba(0,0,0,0.08), 0 14px 28px -10px rgba(4,16,10,0.52)',
          }}
        >
          {sharedCopied ? (
            <>
              <Check className="w-4 h-4 text-[#166534]" strokeWidth={2.25} aria-hidden="true" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share className="w-4 h-4 text-[#141413]" strokeWidth={2.1} aria-hidden="true" />
              <span>Share</span>
            </>
          )}
        </button>
      </footer>

      {/* Modals */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onOpenResume={() => {
          setContactOpen(false);
          setResumeOpen(true);
        }}
      />
      <ResumeReaderModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </CuttingMatBackdrop>
  );
}

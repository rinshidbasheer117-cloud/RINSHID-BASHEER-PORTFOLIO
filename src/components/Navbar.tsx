import { useEffect, useRef, useState } from 'react';
import { Accessibility, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE, type PageId } from '../data/portfolio';
import {
  MagneticAction,
  RollingText,
  usePortfolioReducedMotion,
} from './MotionPrimitives';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_SPRING,
  MOTION_STAGGER,
} from '../lib/motionTokens';

type Theme = 'dark' | 'light';
type MotionPreference = 'system' | 'reduce';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  theme: Theme;
  onThemeChange: () => void;
  motionPreference: MotionPreference;
  onMotionPreferenceChange: (preference: MotionPreference) => void;
  systemReducedMotion: boolean;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'work', label: 'Work' },
  { id: 'visuals', label: 'Visuals' },
  { id: 'about', label: 'About' },
];

function MotionPreferenceOptions({
  idPrefix,
  value,
  onChange,
  systemReducedMotion,
}: {
  idPrefix: string;
  value: MotionPreference;
  onChange: (preference: MotionPreference) => void;
  systemReducedMotion: boolean;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-semibold text-primary">Motion</legend>
      <p className="text-[11px] leading-relaxed text-muted">
        Follow your device setting or reduce non-essential movement.
      </p>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Motion preference">
        {([
          ['system', systemReducedMotion ? 'System · reduced' : 'System'],
          ['reduce', 'Reduce motion'],
        ] as const).map(([option, label]) => (
          <label
            key={option}
            htmlFor={`${idPrefix}-${option}`}
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-[11px] transition-colors ${
              value === option
                ? 'border-accent/50 bg-accent/10 text-primary'
                : 'border-line text-muted hover:bg-control-hover'
            }`}
          >
            <input
              id={`${idPrefix}-${option}`}
              type="radio"
              name={`${idPrefix}-motion-preference`}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="accent-accent"
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Navbar({
  activePage,
  onNavigate,
  theme,
  onThemeChange,
  motionPreference,
  onMotionPreferenceChange,
  systemReducedMotion,
}: NavbarProps) {
  const [overDarkBackdrop, setOverDarkBackdrop] = useState(
    () => theme === 'dark' || activePage === 'overview',
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [motionSettingsOpen, setMotionSettingsOpen] = useState(false);
  const navBarRef = useRef<HTMLDivElement | null>(null);
  const motionSettingsRef = useRef<HTMLDivElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = usePortfolioReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const evaluateBackdrop = () => {
      if (theme === 'dark') {
        setOverDarkBackdrop(true);
        return;
      }

      const navRect = navBarRef.current?.getBoundingClientRect();
      const sampleY = navRect
        ? navRect.top + navRect.height * 0.5
        : 44;

      const darkStages = document.querySelectorAll<HTMLElement>(
        '[data-glass-backdrop="dark"]',
      );
      let isDark = false;
      for (const stage of darkStages) {
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.top <= sampleY && rect.bottom >= sampleY) {
          isDark = true;
          break;
        }
      }
      setOverDarkBackdrop(isDark);
    };

    const scheduleCheck = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(evaluateBackdrop);
    };

    evaluateBackdrop();
    // Re-evaluate shortly after page transition settles
    const settleTimer = window.setTimeout(evaluateBackdrop, 240);

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [theme, activePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = mobileDrawerRef.current;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;
    const getFocusableElements = () => Array.from(
      drawer?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    ).filter((element) => element.getClientRects().length > 0);
    const focusFrame = window.requestAnimationFrame(() => getFocusableElements()[0]?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = getFocusableElements();
      if (!focusable.length) {
        event.preventDefault();
        drawer?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!drawer?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (menuButtonRef.current?.isConnected) menuButtonRef.current.focus();
      else if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!motionSettingsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMotionSettingsOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !motionSettingsRef.current?.contains(event.target)) {
        setMotionSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [motionSettingsOpen]);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const useDarkGlass = theme === 'dark' || (overDarkBackdrop && !mobileOpen);

  const glassInkPrimary = useDarkGlass
    ? 'text-[#F7F5F0] drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]'
    : 'text-[#141414]';
  const glassInkMuted = useDarkGlass
    ? 'text-white/75 hover:text-[#F7F5F0]'
    : 'text-[#2D2C29] hover:text-[#111111]';
  const glassControlClass = useDarkGlass
    ? 'border-white/20 bg-white/[0.06] hover:bg-white/[0.14] hover:border-white/35 text-[#F7F5F0]'
    : 'border-black/15 bg-white/25 hover:bg-white/45 hover:border-black/25 text-[#141414]';

  const renderThemeButton = (controlClass: string) => (
    <button
      type="button"
      onClick={onThemeChange}
      aria-label={theme === 'dark' ? 'Switch to day theme' : 'Switch to night theme'}
      title={theme === 'dark' ? 'Switch to day theme' : 'Switch to night theme'}
      aria-pressed={theme === 'light'}
      className={`inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl border px-2.5 transition-colors whitespace-nowrap shrink-0 ${controlClass}`}
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="text-[10px] sm:text-[11px] font-medium whitespace-nowrap">
        {theme === 'dark' ? 'Day' : 'Night'}
      </span>
    </button>
  );

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
        <div
          ref={navBarRef}
          className={`pointer-events-auto max-w-[1280px] mx-auto flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 px-3 sm:px-6 h-14 sm:h-[60px] rounded-2xl liquid-glass-nav ${
            useDarkGlass ? 'liquid-glass-dark' : 'liquid-glass-light'
          }`}
        >
          <button
            type="button"
            onClick={() => handleLinkClick('overview')}
            className={`inline-flex min-h-11 items-center font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.06em] hover:text-accent transition-colors whitespace-nowrap shrink-0 ${glassInkPrimary}`}
          >
            {PROFILE.name}
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative inline-flex min-h-11 items-center py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? glassInkPrimary : glassInkMuted
                  }`}
                >
                  <RollingText text={item.label} />
                  {isActive && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'nav-active-underline'}
                      transition={MOTION_SPRING.tactile}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-accent rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {renderThemeButton(glassControlClass)}

            <div className="relative hidden lg:block" ref={motionSettingsRef}>
              <button
                type="button"
                onClick={() => setMotionSettingsOpen((open) => !open)}
                aria-label="Motion preferences"
                aria-expanded={motionSettingsOpen}
                aria-controls={motionSettingsOpen ? 'desktop-motion-preferences' : undefined}
                title="Motion preferences"
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-2.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  motionPreference === 'reduce'
                    ? 'border-accent/60 bg-accent/20 text-accent'
                    : glassControlClass
                }`}
              >
                <Accessibility className="h-4 w-4" />
                <span>Motion</span>
              </button>
              <AnimatePresence>
                {motionSettingsOpen && (
                  <motion.div
                    id="desktop-motion-preferences"
                    initial={reducedMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
                    animate={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -4, scale: 0.99 }}
                    transition={{ duration: MOTION_DURATION.md, ease: MOTION_EASE.expoOut }}
                    className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-line bg-surface-raised p-4 shadow-2xl"
                  >
                    <MotionPreferenceOptions
                      idPrefix="desktop"
                      value={motionPreference}
                      onChange={onMotionPreferenceChange}
                      systemReducedMotion={systemReducedMotion}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <MagneticAction strength={5} className="hidden lg:inline-block">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                aria-current={activePage === 'contact' ? 'page' : undefined}
                className={`group inline-flex min-h-11 items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                  activePage === 'contact'
                    ? 'bg-inverse text-inverse-foreground'
                    : 'bg-accent text-accent-foreground hover:bg-accent-hover'
                }`}
              >
                <RollingText text="Get in Touch" />
              </button>
            </MagneticAction>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              ref={menuButtonRef}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-colors ${glassControlClass}`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            data-lenis-prevent
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion ? undefined : {
              opacity: 1,
              transition: { duration: MOTION_DURATION.md, ease: MOTION_EASE.expoOut },
            }}
            exit={reducedMotion ? undefined : {
              opacity: 0,
              transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
            }}
            className="fixed inset-0 z-30 bg-canvas/96 backdrop-blur-xl lg:hidden flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-line">
              {[...NAV_LINKS, { id: 'contact' as PageId, label: 'Get in Touch' }].map(
                (item, idx) => {
                  const isActive = activePage === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={reducedMotion ? undefined : {
                        opacity: 1,
                        y: 0,
                        transition: {
                          delay: idx * MOTION_STAGGER.tight,
                          duration: MOTION_DURATION.lg,
                          ease: MOTION_EASE.expoOut,
                        },
                      }}
                      exit={reducedMotion ? undefined : {
                        opacity: 0,
                        y: -8,
                        transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
                      }}
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className="flex items-center justify-between py-4 text-left"
                    >
                      <span
                        className={`font-subdisplay text-4xl font-bold tracking-tight ${
                          isActive ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-subtle">0{idx + 1}</span>
                    </motion.button>
                  );
                },
              )}
            </nav>

            <div className="mt-6 space-y-5 border-t border-line pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-primary">Appearance</div>
                  <div className="text-[11px] text-muted">{theme === 'light' ? 'Day theme' : 'Night theme'}</div>
                </div>
                {renderThemeButton('border-line hover:border-line-strong text-primary hover:bg-control-hover')}
              </div>
              <MotionPreferenceOptions
                idPrefix="mobile"
                value={motionPreference}
                onChange={onMotionPreferenceChange}
                systemReducedMotion={systemReducedMotion}
              />
              <div className="space-y-1 text-xs text-muted">
                <span className="block">{PROFILE.location}</span>
                <span className="block font-mono text-secondary">{PROFILE.email}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

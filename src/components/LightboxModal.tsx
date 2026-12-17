import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ASSETS, type GalleryItem } from '../data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';
import { usePortfolioReducedMotion } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { ParticlePosterEffect } from './ParticlePosterEffect';
import { OrbitalFlowEffect } from './OrbitalFlowEffect';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onChangeIndexRef = useRef(onChangeIndex);
  const activeIndexRef = useRef(activeIndex);
  const itemCountRef = useRef(items.length);
  onCloseRef.current = onClose;
  onChangeIndexRef.current = onChangeIndex;
  activeIndexRef.current = activeIndex;
  itemCountRef.current = items.length;
  const reducedMotion = usePortfolioReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  const stepPrev = () => {
    if (activeIndex === null) return;
    setSlideDir(-1);
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const stepNext = () => {
    if (activeIndex === null) return;
    setSlideDir(1);
    onChangeIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const activeElement = document.activeElement;
    returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const getFocusableElements = () => Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    ).filter((element) => element.getClientRects().length > 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      const currentIndex = activeIndexRef.current;
      if (event.key === 'ArrowRight' && currentIndex !== null) {
        event.preventDefault();
        setSlideDir(1);
        onChangeIndexRef.current((currentIndex + 1) % itemCountRef.current);
      } else if (event.key === 'ArrowLeft' && currentIndex !== null) {
        event.preventDefault();
        setSlideDir(-1);
        onChangeIndexRef.current((currentIndex - 1 + itemCountRef.current) % itemCountRef.current);
      } else if (event.key === 'Tab') {
        const focusable = getFocusableElements();
        if (!focusable.length) {
          event.preventDefault();
          dialogRef.current?.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!dialogRef.current?.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          key="lightbox-overlay"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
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
          onClick={onClose}
          className="fixed inset-0 z-50 bg-canvas/95 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 lg:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
          >
            <div className="flex items-center gap-3 text-xs text-muted">
              <span className="font-mono text-accent tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{current.series}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{current.location}</span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen image"
              className="liquid-glass-nav inline-flex items-center justify-center w-11 h-11 rounded-full text-primary hover:text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0 max-w-5xl w-full mx-auto overflow-hidden"
          >
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous photograph"
              className="liquid-glass-nav hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full text-primary hover:text-primary mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={current.id}
                custom={slideDir}
                initial={reducedMotion ? false : { opacity: 0, x: slideDir * 28, scale: 0.985 }}
                animate={reducedMotion ? undefined : {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: { duration: MOTION_DURATION.lg, ease: MOTION_EASE.expoOut },
                }}
                exit={reducedMotion ? undefined : {
                  opacity: 0,
                  x: slideDir * -20,
                  scale: 0.985,
                  transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
                }}
                className="relative max-h-[calc(100dvh-168px)] sm:max-h-[72dvh] w-full flex items-center justify-center overflow-hidden rounded-xl"
              >
                <div className="relative inline-flex items-center justify-center max-h-[calc(100dvh-168px)] sm:max-h-[72dvh] max-w-full overflow-hidden rounded-xl border border-line shadow-2xl">
                  <ResilientImage
                    src={current.image}
                    alt={current.imageAlt ?? current.title}
                    loading="eager"
                    className="max-h-[calc(100dvh-168px)] sm:max-h-[72dvh] max-w-full w-auto h-auto object-contain block"
                  />
                  {current.image === ASSETS.particleCyclist && (
                    <ParticlePosterEffect density="hero" />
                  )}
                  {current.image === ASSETS.starTrailBike && (
                    <OrbitalFlowEffect density="hero" />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next photograph"
              className="liquid-glass-nav hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full text-primary hover:text-primary ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-3 border-t border-line"
          >
            <div className="space-y-1">
              <h3 id="lightbox-title" className="font-subdisplay text-2xl font-bold tracking-tight text-primary">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted">{current.caption}</p>
            </div>

            <div className="flex sm:hidden items-center gap-2 self-end">
              <button
                type="button"
                onClick={stepPrev}
                aria-label="Previous photograph"
                className="liquid-glass-nav inline-flex items-center justify-center w-11 h-11 rounded-full text-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                aria-label="Next photograph"
                className="liquid-glass-nav inline-flex items-center justify-center w-11 h-11 rounded-full text-primary"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

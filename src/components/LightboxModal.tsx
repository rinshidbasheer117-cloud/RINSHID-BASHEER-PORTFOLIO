import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryItem } from '../data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';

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
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSlideDir(1);
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        setSlideDir(-1);
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          key="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: MOTION_DURATION.md, ease: MOTION_EASE.expoOut },
          }}
          exit={{
            opacity: 0,
            transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
          }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-50 bg-[#0A0A0A]/94 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
          >
            <div className="flex items-center gap-3 text-xs text-[#A8A8A3]">
              <span className="font-mono text-[#FF350D] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{current.series}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline">{current.location}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen image"
              className="liquid-glass-nav inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F5F5F3] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0 max-w-5xl w-full mx-auto overflow-hidden"
          >
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous photograph"
              className="liquid-glass-nav hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F5F5F3] hover:text-white mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={current.id}
                custom={slideDir}
                initial={{ opacity: 0, x: slideDir * 28, scale: 0.985 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: {
                    duration: MOTION_DURATION.lg,
                    ease: MOTION_EASE.expoOut,
                  },
                }}
                exit={{
                  opacity: 0,
                  x: slideDir * -20,
                  scale: 0.985,
                  transition: {
                    duration: MOTION_DURATION.sm,
                    ease: MOTION_EASE.exit,
                  },
                }}
                className="relative max-h-[72vh] w-full flex items-center justify-center overflow-hidden rounded-xl"
              >
                <ResilientImage
                  src={current.image}
                  alt={current.title}
                  loading="eager"
                  className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-xl border border-white/10 shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next photograph"
              className="liquid-glass-nav hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F5F5F3] hover:text-white ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Caption + Mobile Prev/Next */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-3 border-t border-white/10"
          >
            <div className="space-y-1">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F3]">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A8A3]">{current.caption}</p>
            </div>

            <div className="flex sm:hidden items-center gap-2 self-end">
              <button
                type="button"
                onClick={stepPrev}
                aria-label="Previous photograph"
                className="liquid-glass-nav inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F5F5F3]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                aria-label="Next photograph"
                className="liquid-glass-nav inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F5F5F3]"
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

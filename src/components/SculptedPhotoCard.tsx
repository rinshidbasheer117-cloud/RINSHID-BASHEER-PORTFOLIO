import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { usePortfolioReducedMotion } from './MotionPrimitives';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';
import {
  SculptedCornerFillets,
  type SculptedCorner,
} from './SculptedCornerFillets';

export type CutoutVariant = SculptedCorner;

interface SculptedPhotoCardProps {
  src: string;
  alt: string;
  title: string;
  kicker?: string;
  meta?: string;
  indexLabel?: string;
  variant: CutoutVariant;
  naturalWidth?: number;
  naturalHeight?: number;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  ariaLabel?: string;
  delay?: number;
  overlay?: ReactNode;
  showExpandAction?: boolean;
  className?: string;
  maxMediaHeightClass?: string;
}

/**
 * Architectural sculpted photo viewer card:
 * - Outer editorial bezel (`bg-surface`) with crisp hairline border
 * - Inner photo frame locked to the image's true natural orientation (reads
 *   `naturalWidth / naturalHeight` on load so portrait, square, or landscape
 *   images always fit 1:1 with zero awkward distortion)
 * - Four distinct inverted-fillet corner-pocket variants (`top-left`,
 *   `top-right`, `bottom-left`, `bottom-right`) assigned per photo composition
 *   so typography sits in safe negative space and never covers faces or bikes.
 */
export function SculptedPhotoCard({
  src,
  alt,
  title,
  kicker,
  meta,
  indexLabel,
  variant,
  naturalWidth = 4,
  naturalHeight = 5,
  objectPosition = 'center center',
  loading = 'lazy',
  onClick,
  onKeyDown,
  ariaLabel,
  delay = 0,
  overlay,
  showExpandAction = true,
  className = '',
  maxMediaHeightClass = '',
}: SculptedPhotoCardProps) {
  const reducedMotion = usePortfolioReducedMotion();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [ratio, setRatio] = useState<{ w: number; h: number }>({
    w: naturalWidth,
    h: naturalHeight,
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRatio({ w: naturalWidth, h: naturalHeight });
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setRatio({ w: img.naturalWidth, h: img.naturalHeight });
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, naturalWidth, naturalHeight]);

  const isTopLeft = variant === 'top-left';
  const isTopRight = variant === 'top-right';
  const isBottomLeft = variant === 'bottom-left';
  const isBottomRight = variant === 'bottom-right';

  const isRightAligned = isTopRight || isBottomRight;

  // Primary sculpted cutout pocket positioning (2px outer bleed eliminates subpixel seams)
  const pocketPositionClass = isTopLeft
    ? '-top-[2px] -left-[2px] rounded-br-[18px] pr-3.5 pb-3 pt-1.5 pl-1.5'
    : isTopRight
    ? '-top-[2px] -right-[2px] rounded-bl-[18px] pl-3.5 pb-3 pt-1.5 pr-1.5 text-right'
    : isBottomLeft
    ? '-bottom-[2px] -left-[2px] rounded-tr-[18px] pr-3.5 pt-3 pb-1.5 pl-1.5'
    : '-bottom-[2px] -right-[2px] rounded-tl-[18px] pl-3.5 pt-3 pb-1.5 pr-1.5 text-right';

  // Opposing compact sculpted corner tab (index / expand affordance)
  const opposingCorner: SculptedCorner = isTopLeft
    ? 'bottom-right'
    : isTopRight
    ? 'bottom-left'
    : isBottomLeft
    ? 'top-right'
    : 'top-left';

  const opposingPositionClass = isTopLeft
    ? '-bottom-[2px] -right-[2px] rounded-tl-[16px] pl-2.5 pt-2 pb-1 pr-1'
    : isTopRight
    ? '-bottom-[2px] -left-[2px] rounded-tr-[16px] pr-2.5 pt-2 pb-1 pl-1'
    : isBottomLeft
    ? '-top-[2px] -right-[2px] rounded-bl-[16px] pl-2.5 pb-2 pt-1 pr-1'
    : '-top-[2px] -left-[2px] rounded-br-[16px] pr-2.5 pb-2 pt-1 pl-1';

  const interactive = Boolean(onClick);

  return (
    <motion.figure
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={reducedMotion || !interactive ? undefined : { y: -4 }}
      whileTap={reducedMotion || !interactive ? undefined : { scale: 0.99 }}
      transition={{
        duration: MOTION_DURATION.lg,
        delay,
        ease: MOTION_EASE.expoOut,
      }}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-haspopup={interactive ? 'dialog' : undefined}
      aria-label={ariaLabel}
      className={`group relative rounded-[24px] bg-surface border border-line hover:border-line-strong p-2 sm:p-2.5 transition-colors will-change-transform ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Orientation-Fitted Inner Media Stage (pockets sit outside overflow-hidden to eliminate Day-theme corner seams) */}
      <div
        style={{ aspectRatio: `${ratio.w} / ${ratio.h}` }}
        className={`relative w-full ${maxMediaHeightClass}`}
      >
        <div className="relative w-full h-full rounded-[16px] overflow-hidden bg-inset">
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onLoad={(event) => {
              const img = event.currentTarget;
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                setRatio({ w: img.naturalWidth, h: img.naturalHeight });
              }
              setLoaded(true);
            }}
            style={{ objectPosition }}
            className={`block w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${
              reducedMotion ? '' : 'group-hover:scale-[1.035]'
            }`}
          />

          {overlay}
        </div>

        {/* Primary Sculpted Architectural Cutout Pocket (Safe Negative-Space Corner) */}
        <figcaption
          className={`absolute z-20 bg-surface max-w-[68%] sm:max-w-[66%] ${pocketPositionClass}`}
        >
          <SculptedCornerFillets corner={variant} />

          <div className="space-y-0.5">
            {(kicker || meta) && (
              <div
                className={`flex flex-wrap items-center gap-1.5 text-[10px] font-mono tracking-wide leading-tight ${
                  isRightAligned ? 'justify-end' : 'justify-start'
                }`}
              >
                {kicker && <span className="text-accent font-medium">{kicker}</span>}
                {kicker && meta && (
                  <span aria-hidden="true" className="text-faint">
                    ·
                  </span>
                )}
                {meta && <span className="text-subtle truncate">{meta}</span>}
              </div>
            )}
            <div className="font-subdisplay text-lg sm:text-xl font-bold tracking-[-0.01em] leading-[1.08] text-primary">
              {title}
            </div>
          </div>
        </figcaption>

        {/* Opposing Sculpted Corner Tab (Index + Tactile Expand Trigger) */}
        {(showExpandAction || indexLabel) && (
          <div
            aria-hidden="true"
            className={`absolute z-20 bg-surface ${opposingPositionClass}`}
          >
            <SculptedCornerFillets corner={opposingCorner} />

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-control group-hover:bg-accent group-hover:text-accent-foreground text-secondary transition-colors duration-200">
              {indexLabel && (
                <span className="font-mono text-[10px] tabular-nums">
                  {indexLabel}
                </span>
              )}
              {showExpandAction && (
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </div>
          </div>
        )}
      </div>
    </motion.figure>
  );
}

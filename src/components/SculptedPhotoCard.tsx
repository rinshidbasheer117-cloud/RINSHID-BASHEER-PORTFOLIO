import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { usePortfolioReducedMotion } from './MotionPrimitives';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';

export type CutoutVariant =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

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
 * Concave quarter-circle fillet that seamlessly blends a sculpted
 * corner cutout back into the surrounding card bezel (inspired by
 * stepped inverted-corner editorial frames).
 */
function ConcaveFillet({
  rotation,
  className = '',
}: {
  rotation: 0 | 90 | 180 | 270;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`pointer-events-none absolute w-4 h-4 ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
    </svg>
  );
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

  // Primary sculpted cutout pocket positioning + smooth outer rounded corner
  const pocketPositionClass = isTopLeft
    ? 'top-0 left-0 rounded-br-[18px] pr-3.5 pb-3 pt-1 pl-1'
    : isTopRight
    ? 'top-0 right-0 rounded-bl-[18px] pl-3.5 pb-3 pt-1 pr-1 text-right'
    : isBottomLeft
    ? 'bottom-0 left-0 rounded-tr-[18px] pr-3.5 pt-3 pb-1 pl-1'
    : 'bottom-0 right-0 rounded-tl-[18px] pl-3.5 pt-3 pb-1 pr-1 text-right';

  // Opposing compact sculpted corner tab (index / expand affordance)
  const opposingPositionClass = isTopLeft
    ? 'bottom-0 right-0 rounded-tl-[16px] pl-2.5 pt-2 pb-0.5 pr-0.5'
    : isTopRight
    ? 'bottom-0 left-0 rounded-tr-[16px] pr-2.5 pt-2 pb-0.5 pl-0.5'
    : isBottomLeft
    ? 'top-0 right-0 rounded-bl-[16px] pl-2.5 pb-2 pt-0.5 pr-0.5'
    : 'top-0 left-0 rounded-br-[16px] pr-2.5 pb-2 pt-0.5 pl-0.5';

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
      {/* Orientation-Fitted Inner Media Stage */}
      <div
        style={{ aspectRatio: `${ratio.w} / ${ratio.h}` }}
        className={`relative w-full rounded-[16px] overflow-hidden bg-inset ${maxMediaHeightClass}`}
      >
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

        {/* Primary Sculpted Architectural Cutout Pocket (Safe Negative-Space Corner) */}
        <figcaption
          className={`absolute z-20 bg-surface max-w-[68%] sm:max-w-[66%] ${pocketPositionClass}`}
        >
          {/* Two concave inverse-radius fillets molding the pocket seamlessly to the bezel */}
          {isTopLeft && (
            <>
              <ConcaveFillet rotation={0} className="top-0 left-full" />
              <ConcaveFillet rotation={0} className="top-full left-0" />
            </>
          )}
          {isTopRight && (
            <>
              <ConcaveFillet rotation={90} className="top-0 right-full" />
              <ConcaveFillet rotation={90} className="top-full right-0" />
            </>
          )}
          {isBottomLeft && (
            <>
              <ConcaveFillet rotation={270} className="bottom-full left-0" />
              <ConcaveFillet rotation={270} className="bottom-0 left-full" />
            </>
          )}
          {isBottomRight && (
            <>
              <ConcaveFillet rotation={180} className="bottom-full right-0" />
              <ConcaveFillet rotation={180} className="bottom-0 right-full" />
            </>
          )}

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
            {isTopLeft && (
              <>
                <ConcaveFillet rotation={180} className="bottom-full right-0" />
                <ConcaveFillet rotation={180} className="bottom-0 right-full" />
              </>
            )}
            {isTopRight && (
              <>
                <ConcaveFillet rotation={270} className="bottom-full left-0" />
                <ConcaveFillet rotation={270} className="bottom-0 left-full" />
              </>
            )}
            {isBottomLeft && (
              <>
                <ConcaveFillet rotation={90} className="top-0 right-full" />
                <ConcaveFillet rotation={90} className="top-full right-0" />
              </>
            )}
            {isBottomRight && (
              <>
                <ConcaveFillet rotation={0} className="top-0 left-full" />
                <ConcaveFillet rotation={0} className="top-full left-0" />
              </>
            )}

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

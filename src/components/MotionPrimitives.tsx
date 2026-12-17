import {
  createContext,
  forwardRef,
  useContext,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from '../lib/motionTokens';

const MotionPreferenceContext = createContext<boolean | null>(null);

export function MotionPreferenceProvider({
  reducedMotion,
  children,
}: {
  reducedMotion: boolean;
  children: ReactNode;
}) {
  return (
    <MotionPreferenceContext.Provider value={reducedMotion}>
      {children}
    </MotionPreferenceContext.Provider>
  );
}

export function usePortfolioReducedMotion() {
  const providedPreference = useContext(MotionPreferenceContext);
  const systemPreference = useReducedMotion();
  return providedPreference ?? Boolean(systemPreference);
}

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial headline reveal: rises cleanly out of an overflow mask
 * and settles into a stable reading hold.
 */
export function MaskReveal({
  children,
  delay = 0,
  className = '',
}: MaskRevealProps) {
  const prefersReduced = usePortfolioReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '48%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: MOTION_DURATION.xl,
          delay,
          ease: MOTION_EASE.expoOut,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Viewport-aware section reveal with subtle scale & depth settle.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const prefersReduced = usePortfolioReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.988 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: MOTION_DURATION.xl,
        delay,
        ease: MOTION_EASE.expoOut,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltMax?: number;
  lift?: number;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
  ariaHasPopup?: 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid' | boolean;
  as?: 'div' | 'article' | 'figure';
  layout?: boolean;
  layoutId?: string;
  delay?: number;
}

/**
 * Trifecta-inspired tactile surface card:
 * - Subtle spring-damped 3D perspective tilt following pointer position
 * - Specular radial spotlight gliding smoothly beneath cursor
 * - Clean lift on hover and crisp press settle
 * - Respects reduced motion automatically
 */
export const InteractiveCard = forwardRef(function InteractiveCard(
  {
    children,
    className = '',
    spotlightColor = 'rgba(255, 53, 13, 0.16)',
    tiltMax = 3.5,
    lift = -5,
    onClick,
    onKeyDown,
    role,
    tabIndex,
    ariaLabel,
    ariaHasPopup,
    as = 'div',
    layout = false,
    layoutId,
    delay = 0,
  }: InteractiveCardProps,
  forwardedRef: Ref<HTMLElement>
) {
  const prefersReduced = usePortfolioReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);

  const setMergedRef = (node: HTMLElement | null) => {
    cardRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef && 'current' in forwardedRef) {
      (forwardedRef as { current: HTMLElement | null }).current = node;
    }
  };

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.6 });
  const smoothSpotOpacity = useSpring(spotOpacity, { stiffness: 280, damping: 28 });

  const rotateX = useTransform(smoothY, [0, 1], [tiltMax, -tiltMax]);
  const rotateY = useTransform(smoothX, [0, 1], [-tiltMax, tiltMax]);
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, ${spotlightColor}, transparent 68%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    spotOpacity.set(0);
  };

  const MotionTag =
    as === 'article' ? motion.article : as === 'figure' ? motion.figure : motion.div;

  return (
    <MotionTag
      ref={setMergedRef as never}
      layout={!prefersReduced && layout}
      layoutId={prefersReduced ? undefined : layoutId}
      initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.988 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
      whileHover={prefersReduced ? undefined : { y: lift }}
      whileTap={prefersReduced || !onClick ? undefined : { scale: 0.988 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: MOTION_DURATION.lg,
        delay,
        ease: MOTION_EASE.expoOut,
        layout: MOTION_SPRING.settle,
      }}
      style={
        prefersReduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-haspopup={ariaHasPopup}
      className={`relative ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{
            background: spotlightBackground,
            opacity: smoothSpotOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      )}
      {children}
    </MotionTag>
  );
});

interface MagneticActionProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor attraction for high-intent buttons and links.
 */
export function MagneticAction({
  children,
  className = 'inline-block',
  strength = 6,
}: MagneticActionProps) {
  const prefersReduced = usePortfolioReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.5 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, dx)) * strength);
    rawY.set(Math.max(-1, Math.min(1, dy)) * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Vertical slot-roll hover typography (Trifecta / Framer agency style).
 * Requires a parent element with Tailwind `group` class.
 */
export function RollingText({ text, className = '' }: RollingTextProps) {
  const prefersReduced = usePortfolioReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.15] ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
      >
        {text}
      </span>
    </span>
  );
}

interface ParallaxMediaProps {
  children: ReactNode;
  className?: string;
  range?: number;
}

/**
 * Scroll-linked vertical depth parallax for editorial photography frames.
 */
export function ParallaxMedia({
  children,
  className = '',
  range = 14,
}: ParallaxMediaProps) {
  const prefersReduced = usePortfolioReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const safeRange = Math.min(range, 14);
  const hasPositionClass = /\b(absolute|fixed|sticky)\b/.test(className);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
  });
  const y = useTransform(smoothProgress, [0, 1], [-safeRange, safeRange]);

  if (prefersReduced) {
    return (
      <div className={`${hasPositionClass ? '' : 'relative'} overflow-hidden ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`${hasPositionClass ? '' : 'relative'} overflow-hidden ${className}`}
    >
      <motion.div
        style={{ y, scale: 1.1 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Spring-smoothed continuous scroll progress hairline docked at the top edge.
 */
export function ScrollProgressRail() {
  const prefersReduced = usePortfolioReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent/80 z-50 pointer-events-none"
    />
  );
}

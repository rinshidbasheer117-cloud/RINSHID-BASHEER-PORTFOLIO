import { createContext, useContext, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';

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
 * Editorial headline reveal: a larger masked rise gives the opening hierarchy
 * while the short deceleration leaves the text immediately readable.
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
 * Viewport-aware section reveal: rises and settles once with a little depth,
 * then stays still for a comfortable reading hold on desktop and mobile.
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
      initial={{ opacity: 0, y: 32, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -6% 0px' }}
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

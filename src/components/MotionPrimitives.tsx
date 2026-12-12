import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked typographic reveal: slides up cleanly out of an overflow mask
 * using expoOut deceleration, then holds still for uninterrupted reading.
 */
export function MaskReveal({
  children,
  delay = 0,
  className = '',
}: MaskRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '28%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: MOTION_DURATION.lg,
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
 * Viewport-aware section reveal: triggers once when any portion enters view
 * (preventing tall mobile sections from staying hidden), settling quickly
 * into a stable reading hold.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: MOTION_DURATION.lg,
        delay,
        ease: MOTION_EASE.expoOut,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

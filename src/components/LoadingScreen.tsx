import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface LoadingScreenProps {
  reducedMotion: boolean;
}

export function LoadingScreen({ reducedMotion }: LoadingScreenProps) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={
        reducedMotion
          ? { opacity: 0, transition: { duration: 0 } }
          : { opacity: 0, transition: { duration: 0.22, ease: 'easeOut' } }
      }
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-canvas px-5 sm:px-8"
      role="status"
      aria-live="polite"
      aria-label={`Loading ${PROFILE.name}'s portfolio`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to bottom, black, transparent 72%)',
        }}
      />

      <div className="relative z-10 w-full max-w-xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.09] pb-4">
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-primary">
            {PROFILE.name}
          </span>
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.14em] text-subtle">
            PORTFOLIO · 2026
          </span>
        </div>

        <div className="py-12 sm:py-16">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-accent-soft">
            <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
            Preparing selected work
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.04] text-primary">
            Design, cycling, and useful software.
          </h1>
          <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-subtle">
            Loading the project archive and visual studies.
          </p>
        </div>

        <div className="space-y-3">
          <div className="relative h-px overflow-hidden bg-white/[0.12]">
            <motion.span
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.72, ease: 'easeInOut' }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-y-0 left-0 w-full bg-accent"
            />
          </div>
          <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono text-subtle">
            <span>RINSHID BASHEER · CREATIVE PORTFOLIO</span>
            <span className="text-muted">READY</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

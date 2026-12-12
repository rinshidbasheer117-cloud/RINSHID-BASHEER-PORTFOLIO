/**
 * Zero-Slop Tokenized Motion System
 * Derived from zsd-design-md duration/easing tokens and staged choreography principles:
 * - Zero arbitrary durations or linear transitions
 * - Context-specific easing (easeOutExpo entrances, easeStandard shifts, easeExit exits)
 * - Staged Opening -> Readable Hold -> Handoff rhythm
 * - Full prefers-reduced-motion compliance (instant stable state swaps)
 */

export const MOTION_DURATION = {
  /** 100ms — instant press feedback, focus rings, pointer-down response */
  xs: 0.1,
  /** 150ms — micro-interactions, icon shifts, hover underlines */
  sm: 0.15,
  /** 200ms — standard action transitions, filter controls, accordions, tabs */
  md: 0.2,
  /** 350ms — page transitions, modal/lightbox reveals, editorial entrances */
  lg: 0.35,
  /** 500ms — choreographed page handoff curtain & major layout shifts */
  xl: 0.5,
} as const;

export const MOTION_EASE = {
  /** High-precision deceleration for arriving elements and masked reveals */
  expoOut: [0.16, 1, 0.3, 1] as const,
  /** Balanced curve for in-place state changes and 200ms action transitions */
  standard: [0.4, 0, 0.2, 1] as const,
  /** Decisive acceleration for exiting elements — never lingers */
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const MOTION_SPRING = {
  /** Critically damped tactile spring for shared nav indicators & interruptible controls */
  tactile: {
    type: 'spring' as const,
    stiffness: 420,
    damping: 34,
    mass: 0.85,
  },
  /** Gentle settling spring for interactive cards and modal sheets */
  settle: {
    type: 'spring' as const,
    stiffness: 340,
    damping: 32,
    mass: 0.9,
  },
} as const;

export const MOTION_STAGGER = {
  /** Tight editorial stagger between sibling cards/items */
  tight: 0.045,
  /** Calm reading stagger between hero/section blocks */
  section: 0.07,
} as const;

export const PAGE_ORDER = [
  'overview',
  'work',
  'visuals',
  'about',
  'contact',
] as const;

export function getNavigationDirection(from: string, to: string): 1 | -1 {
  const fromIdx = PAGE_ORDER.indexOf(from as (typeof PAGE_ORDER)[number]);
  const toIdx = PAGE_ORDER.indexOf(to as (typeof PAGE_ORDER)[number]);
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return 1;
  return toIdx > fromIdx ? 1 : -1;
}

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, PROFILE, type PageId } from '../data/portfolio';
import {
  MagneticAction,
  MaskReveal,
  RollingText,
  usePortfolioReducedMotion,
} from './MotionPrimitives';
import { MOTION_STAGGER } from '../lib/motionTokens';

interface StudioHeroWallProps {
  onNavigate: (page: PageId) => void;
}

function HeroConcaveFillet({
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
 * Unified full-frame studio hero inside the signature sculpted architectural bezel:
 * - Uses ONE cohesive full-frame dark studio backdrop (#090807) matching the photo's
 *   true obsidian floor and shadow depth, with subtle warm ambient key light across the
 *   entire frame—completely eliminating the awkward isolated side-shadow bands.
 * - Soft elliptical studio-spotlight framing lets Rinshid, his carbon road bike, and the
 *   warm diagonal studio beam emerge seamlessly with zero cropping or body distortion.
 * - Preserves the sculpted inverted-corner card bezel and concave-fillet pockets.
 */
export function StudioHeroWall({ onNavigate }: StudioHeroWallProps) {
  const reducedMotion = usePortfolioReducedMotion();

  return (
    <section className="w-full px-2 sm:px-4 lg:px-6">
      {/* Signature Sculpted Architectural Bezel extending flush from the top of the page */}
      <div className="max-w-[1360px] mx-auto rounded-b-[28px] bg-surface border-x border-b border-line px-2 pb-2 sm:px-2.5 sm:pb-2.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)]">
        <div className="relative isolate w-full overflow-hidden rounded-b-[20px] bg-[#090807]">
          {/* Cohesive full-frame ambient studio atmosphere — uniform across left, top, and right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 76% at 72% 46%, rgba(128, 106, 78, 0.28) 0%, rgba(58, 48, 36, 0.14) 44%, rgba(9, 8, 7, 0) 76%), radial-gradient(ellipse 68% 62% at 22% 38%, rgba(74, 61, 45, 0.16) 0%, rgba(9, 8, 7, 0) 72%), linear-gradient(180deg, #0D0B09 0%, #0A0908 65%, #070606 100%)',
            }}
          />

          {/* Subtle full-frame warm diagonal key-light continuity unifying headline & portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              background:
                'linear-gradient(116deg, rgba(162, 136, 102, 0.08) 0%, rgba(162, 136, 102, 0.16) 36%, rgba(9, 8, 7, 0) 64%)',
            }}
          />

          {/* Unified Foreground Composition: Heading + Untouched 1632x2048 Studio Portrait */}
          <div className="relative z-10 max-w-[1240px] mx-auto px-0 md:px-6 lg:px-10 pt-24 sm:pt-28 md:pt-24 [@media(orientation:landscape)_and_(max-height:540px)]:px-5 [@media(orientation:landscape)_and_(max-height:540px)]:pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 md:items-end gap-0 md:gap-4 lg:gap-6 [@media(orientation:landscape)_and_(max-height:540px)]:grid-cols-12 [@media(orientation:landscape)_and_(max-height:540px)]:items-end [@media(orientation:landscape)_and_(max-height:540px)]:gap-4">
              {/* Typographic Anchor integrated directly inside the unified full-frame studio stage */}
              <div className="md:col-span-6 [@media(orientation:landscape)_and_(max-height:540px)]:col-span-7 relative z-20 px-5 sm:px-8 md:px-0 pt-3 sm:pt-5 pb-4 sm:pb-6 md:py-16 lg:py-24 md:self-center [@media(orientation:landscape)_and_(max-height:540px)]:px-0 [@media(orientation:landscape)_and_(max-height:540px)]:py-6 [@media(orientation:landscape)_and_(max-height:540px)]:self-center">
                <div className="space-y-4 sm:space-y-5 max-w-xl [@media(orientation:landscape)_and_(max-height:540px)]:space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-hud uppercase tracking-[0.08em]">
                    <span className="text-[#FF5A36] font-semibold">
                      {PROFILE.roleLine}
                    </span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    <span className="text-white/80">
                      {PROFILE.location}
                    </span>
                  </div>

                  <MaskReveal delay={MOTION_STAGGER.tight}>
                    <h1 className="font-display text-[clamp(1.65rem,4.5vw,3.4rem)] font-extrabold uppercase leading-[1.06] tracking-[0.015em] text-[#F9F6F0] [@media(orientation:landscape)_and_(max-height:540px)]:text-[clamp(1.35rem,3.4vw,2.1rem)]">
                      {PROFILE.heroHeadline}
                    </h1>
                  </MaskReveal>

                  <p className="text-sm sm:text-base text-[#DDD6CA]/88 leading-relaxed max-w-md [@media(orientation:landscape)_and_(max-height:540px)]:text-xs">
                    {PROFILE.heroLead}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 [@media(orientation:landscape)_and_(max-height:540px)]:pt-1">
                    <MagneticAction strength={6}>
                      <motion.button
                        type="button"
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        onClick={() => onNavigate('work')}
                        className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#FF350D] hover:bg-[#F04424] text-[#111111] text-sm font-semibold shadow-[0_12px_30px_-8px_rgba(255,53,13,0.48)] transition-colors whitespace-nowrap shrink-0 [@media(orientation:landscape)_and_(max-height:540px)]:px-4 [@media(orientation:landscape)_and_(max-height:540px)]:py-2.5 [@media(orientation:landscape)_and_(max-height:540px)]:text-xs"
                      >
                        <RollingText text="Explore Selected Work" />
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </motion.button>
                    </MagneticAction>

                    <MagneticAction strength={5}>
                      <motion.button
                        type="button"
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        onClick={() => onNavigate('visuals')}
                        className="group inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md border border-white/15 text-[#F7F4EE] text-sm font-medium transition-colors whitespace-nowrap shrink-0 [@media(orientation:landscape)_and_(max-height:540px)]:px-3.5 [@media(orientation:landscape)_and_(max-height:540px)]:py-2.5 [@media(orientation:landscape)_and_(max-height:540px)]:text-xs"
                      >
                        <RollingText text="Visual Archive (12)" />
                        <ArrowUpRight className="w-4 h-4 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.button>
                    </MagneticAction>
                  </div>
                </div>
              </div>

              {/* Untouched 1632x2048 Studio Portrait emerging cleanly from the unified full-frame studio stage */}
              <div className="md:col-span-6 [@media(orientation:landscape)_and_(max-height:540px)]:col-span-5 relative -mt-6 sm:-mt-10 md:mt-0 [@media(orientation:landscape)_and_(max-height:540px)]:mt-0 w-full flex justify-center md:justify-end">
                <div className="relative inline-block w-full max-w-[560px] md:max-w-none [@media(orientation:landscape)_and_(max-height:540px)]:w-auto">
                  <img
                    src={ASSETS.studioBikeHero}
                    alt="Rinshid Basheer seated on carbon road bike under diagonal studio light"
                    width={1632}
                    height={2048}
                    decoding="async"
                    fetchPriority="high"
                    className="hero-spotlight-photo block w-full h-auto max-w-full [@media(orientation:landscape)_and_(max-height:540px)]:w-auto [@media(orientation:landscape)_and_(max-height:540px)]:max-h-[82dvh] select-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Preserved Sculpted Inverted-Corner Card Pocket (Bottom-Left): About & Coordinates */}
          <div className="absolute bottom-0 left-0 z-20 bg-surface rounded-tr-[18px] pr-3 pt-2.5 pb-0.5 pl-0.5">
            <HeroConcaveFillet rotation={270} className="bottom-full left-0" />
            <HeroConcaveFillet rotation={270} className="bottom-0 left-full" />
            <button
              type="button"
              onClick={() => onNavigate('about')}
              aria-label="Learn more about Rinshid Basheer"
              className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-control hover:bg-accent hover:text-accent-foreground text-secondary transition-colors duration-200"
            >
              <span className="font-hud text-[11px] font-semibold uppercase tracking-[0.08em] text-accent group-hover:text-accent-foreground">
                ABOUT
              </span>
              <span aria-hidden="true" className="text-faint hidden sm:inline group-hover:text-accent-foreground/60">
                ·
              </span>
              <span className="hidden sm:inline font-hud text-[11px] tracking-[0.06em] tabular-nums">
                {PROFILE.coordinates}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Preserved Sculpted Inverted-Corner Card Pocket (Bottom-Right): Studio Frame Caption */}
          <div className="hidden sm:block absolute bottom-0 right-0 z-20 bg-surface rounded-tl-[18px] pl-3.5 pt-2.5 pb-1 pr-1.5 text-right">
            <HeroConcaveFillet rotation={180} className="bottom-full right-0" />
            <HeroConcaveFillet rotation={180} className="bottom-0 right-full" />
            <div className="flex items-center justify-end gap-1.5 font-hud text-[10px] uppercase tracking-[0.08em] leading-tight">
              <span className="text-accent font-semibold">DUBAI</span>
              <span aria-hidden="true" className="text-faint">·</span>
              <span className="text-subtle">01</span>
            </div>
            <div className="font-subdisplay text-base sm:text-lg font-bold tracking-[-0.01em] leading-[1.08] text-primary">
              Cycling Studio Frame
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

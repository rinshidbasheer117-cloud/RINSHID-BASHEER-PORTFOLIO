import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { DisciplineItem, PageId } from '../data/portfolio';
import { ParticlePosterEffect } from './ParticlePosterEffect';
import { OrbitalFlowEffect } from './OrbitalFlowEffect';
import { usePortfolioReducedMotion } from './MotionPrimitives';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';

interface DisciplineEditorialStageProps {
  discipline: DisciplineItem;
  naturalWidth: number;
  naturalHeight: number;
  onNavigate: (page: PageId) => void;
}

function StageConcaveFillet({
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
 * Unified Discipline showcase inside the sculpted architectural bezel:
 * - True photographic continuity: pure `#000000` obsidian stage for the black-ground
 *   particle poster, and real full-bleed blurred-atmosphere continuation of the
 *   actual photograph for scenic shots (zero flat color blocks, zero seams).
 * - Sculpted inverted-corner card pockets (`StageConcaveFillet`) are anchored strictly
 *   to the TRUE outer bottom-left and bottom-right corners of the unified card—never
 *   mid-edge between copy and media—keeping every border clean and continuous.
 * - Preserves each photo's exact natural aspect ratio without covering faces or bikes.
 */
export function DisciplineEditorialStage({
  discipline,
  naturalWidth,
  naturalHeight,
  onNavigate,
}: DisciplineEditorialStageProps) {
  const reducedMotion = usePortfolioReducedMotion();
  const isPureBlackStudio = discipline.id === 'telemetry-motion';
  const sceneLocation =
    discipline.sceneCredit.split(' · ')[1] ?? discipline.sceneCredit;

  return (
    <div className="p-2.5 sm:p-3.5">
      {/* Unified Sculpted Inner Stage */}
      <div
        className={`relative isolate overflow-hidden rounded-[18px] ${
          isPureBlackStudio ? 'bg-black' : 'bg-[#0C0F14]'
        }`}
      >
        {/* True Photographic Atmospheric Continuation for Scenic Photos */}
        {!isPureBlackStudio && (
          <>
            <img
              src={discipline.image}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 blur-[46px] saturate-115 opacity-80 select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0C10]/88 via-[#0A0C10]/62 to-[#0A0C10]/18 md:bg-gradient-to-r md:from-[#0A0C10]/90 md:via-[#0A0C10]/68 md:to-transparent"
            />
          </>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={discipline.id}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={
              reducedMotion
                ? undefined
                : {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: MOTION_DURATION.lg,
                      ease: MOTION_EASE.expoOut,
                    },
                  }
            }
            exit={
              reducedMotion
                ? undefined
                : {
                    opacity: 0,
                    y: -8,
                    transition: {
                      duration: MOTION_DURATION.sm,
                      ease: MOTION_EASE.exit,
                    },
                  }
            }
            className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center"
          >
            {/* Integrated Discipline Copy sitting seamlessly inside the unified stage */}
            <div className="md:col-span-6 p-5 sm:p-8 lg:p-10 md:pb-24 flex flex-col justify-between gap-7 sm:gap-8">
              <div className="space-y-3.5 sm:space-y-4">
                <div className="inline-flex items-center gap-2 font-hud text-xs font-medium uppercase tracking-[0.1em] text-white/70">
                  <span className="text-[#FF5A36] font-semibold">
                    DISCIPLINE {discipline.index} / 04
                  </span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="truncate">{sceneLocation}</span>
                </div>

                <h3 className="font-subdisplay text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.01em] leading-[1.04] text-[#F9F7F3] drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
                  {discipline.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-lg">
                  {discipline.summary}
                </p>
              </div>

              <div className="space-y-4">
                <div className="font-hud text-[11px] uppercase tracking-[0.1em] text-white/55">
                  Key Focus Areas
                </div>

                <ul className="divide-y divide-white/12 border-y border-white/12">
                  {discipline.deliverables.map((line, i) => (
                    <li
                      key={line}
                      className="py-2.5 sm:py-3 flex items-center justify-between gap-4 text-sm text-white/90"
                    >
                      <span className="min-w-0 flex-1">{line}</span>
                      <span className="shrink-0 font-hud text-xs font-semibold tracking-[0.08em] text-[#FF8A6E] tabular-nums">
                        0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-hud text-2xl sm:text-3xl font-bold uppercase tracking-[0.05em] text-[#F9F7F3] tabular-nums leading-none">
                      {discipline.focusStat}
                    </div>
                    <div className="text-xs text-white/65 mt-1">
                      {discipline.focusLabel}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-[#FF350D] hover:text-[#111111] backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Work</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Full-Width Untouched Discipline Photo at Exact Natural Proportions */}
            <div className="md:col-span-6 relative flex items-center justify-center overflow-hidden">
              <div
                style={{ aspectRatio: `${naturalWidth} / ${naturalHeight}` }}
                className="relative w-full overflow-hidden"
              >
                <img
                  src={discipline.image}
                  alt={discipline.imageAlt}
                  loading="eager"
                  className={`block w-full h-full object-cover object-center select-none ${
                    isPureBlackStudio ? '' : 'discipline-blend-photo'
                  }`}
                />

                {discipline.id === 'telemetry-motion' && (
                  <ParticlePosterEffect density="hero" />
                )}
                {discipline.id === 'visual-edits' && (
                  <OrbitalFlowEffect density="hero" />
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Sculpted Bottom-Left Outer Corner Pocket — anchored cleanly to the card's true bottom-left edge */}
        <div className="pointer-events-auto absolute bottom-0 left-0 z-20 bg-surface rounded-tr-[18px] pr-3 pt-2.5 pb-1 pl-1">
          <StageConcaveFillet rotation={270} className="bottom-full left-0" />
          <StageConcaveFillet rotation={270} className="bottom-0 left-full" />
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-control hover:bg-control-hover border border-line text-[11px] font-hud font-semibold uppercase tracking-[0.08em] text-secondary hover:text-primary transition-colors tabular-nums"
          >
            <span className="text-accent">{discipline.focusStat}</span>
            <span aria-hidden="true" className="text-faint">
              ·
            </span>
            <span className="hidden sm:inline">PROJECTS</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-subtle" />
          </button>
        </div>

        {/* Sculpted Bottom-Right Outer Corner Pocket — anchored cleanly to the card's true bottom-right edge */}
        <div className="pointer-events-none absolute bottom-0 right-0 z-20 bg-surface rounded-tl-[18px] pl-3.5 pt-2.5 pb-1 pr-1.5 text-right max-w-[66%] sm:max-w-none">
          <StageConcaveFillet rotation={180} className="bottom-full right-0" />
          <StageConcaveFillet rotation={180} className="bottom-0 right-full" />
          <div className="flex items-center justify-end gap-1.5 font-hud text-[10px] uppercase tracking-[0.08em] leading-tight">
            <span className="text-accent font-semibold">{discipline.index}</span>
            <span aria-hidden="true" className="text-faint">
              ·
            </span>
            <span className="text-subtle truncate">{sceneLocation}</span>
          </div>
          <div className="font-subdisplay text-base sm:text-xl font-bold tracking-[-0.01em] leading-[1.06] text-primary">
            {discipline.shortLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

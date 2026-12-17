import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Pause,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ASSETS,
  DISCIPLINES,
  FAQS,
  HERO_METRICS,
  PROJECTS,
  type PageId,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { StudioHeroWall } from '../components/StudioHeroWall';
import { DisciplineEditorialStage } from '../components/DisciplineEditorialStage';
import {
  InteractiveCard,
  RollingText,
  ScrollReveal,
  usePortfolioReducedMotion,
} from '../components/MotionPrimitives';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_SPRING,
  MOTION_STAGGER,
} from '../lib/motionTokens';

interface OverviewPageProps {
  projects?: ProjectItem[];
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const TAB_DURATION_MS = 6500;
const DISCIPLINE_IMAGE_META: Record<
  (typeof DISCIPLINES)[number]['id'],
  { width: number; height: number }
> = {
  'telemetry-motion': { width: 1024, height: 1536 },
  'cycling-culture': { width: 1084, height: 1439 },
  'visual-edits': { width: 1122, height: 1402 },
  'field-capture': { width: 1084, height: 1337 },
};

export function OverviewPage({
  projects = PROJECTS,
  onNavigate,
  onSelectProject,
}: OverviewPageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [manualPause, setManualPause] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const disciplineCardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePortfolioReducedMotion();
  const autoplayEnabled =
    !reducedMotion &&
    !manualPause &&
    !isHovered &&
    !isFocused &&
    isInView &&
    isDocumentVisible;

  useEffect(() => {
    if (!autoplayEnabled) return;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => (prev + 1) % DISCIPLINES.length);
    }, TAB_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [autoplayEnabled, activeTab]);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    const target = disciplineCardRef.current;
    if (!target) return;
    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.15 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const currentDiscipline = DISCIPLINES[activeTab];

  return (
    <div className="space-y-24 sm:space-y-32 pb-16 sm:pb-24">
      {/* 1. Unified Full-Bleed Studio Wall Hero + Full-Width Metric Strip */}
      <div>
        <StudioHeroWall onNavigate={onNavigate} />

        {/* Full-Width 4-Column Metric Strip Below Hero Wall */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HERO_METRICS.map((item, idx) => {
              const displayValue =
                idx === 1 ? String(projects.length).padStart(2, '0') : item.value;
              return (
                <InteractiveCard
                  key={item.label}
                  delay={idx * MOTION_STAGGER.tight}
                  tiltMax={3.5}
                  lift={-4}
                  spotlightColor="rgba(255, 53, 13, 0.12)"
                  className="bg-surface border border-line hover:border-line-strong rounded-xl px-5 py-5 sm:px-6 sm:py-6 flex flex-col justify-between transition-colors"
                >
                  <div className="font-hud text-3xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-primary tabular-nums">
                    {displayValue}
                  </div>
                  <div className="font-hud text-[11px] sm:text-xs uppercase tracking-[0.06em] text-subtle mt-1.5">
                    {item.label}
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </section>
      </div>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="border-y border-line py-4 overflow-hidden bg-surface-deep"
      >
        <div className="marquee-track text-xs sm:text-sm text-subtle tracking-wide">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 pr-8">
              <span>Bike-Ride Telemetry</span>
              <span className="text-accent">·</span>
              <span>Ride Analysis &amp; Coaching</span>
              <span className="text-accent">·</span>
              <span>Focus &amp; Task Tools</span>
              <span className="text-accent">·</span>
              <span>Bike Listings Inventory</span>
              <span className="text-accent">·</span>
              <span>Visual Edits &amp; Poster Art</span>
              <span className="text-accent">·</span>
              <span>Dubai Road Cycling</span>
              <span className="text-accent">·</span>
              <span>Creative Builder &amp; Designer</span>
              <span className="text-accent">·</span>
              <span>Linux &amp; Web Craft</span>
              <span className="text-accent">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Tabbed Disciplines Breakdown (Scene-Matched Practice Context) */}
      <ScrollReveal>
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-medium text-accent">
                01. Core Disciplines
              </div>
              <h2 className="font-subdisplay text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.01em] leading-[1.04] text-primary">
                Where cycling life, visual direction, and software craft meet.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="text-sm text-subtle max-w-sm leading-relaxed">
                Each discipline below connects to the real road rides, photo edits, and
                interactive tools I am building.
              </p>
              <button
                type="button"
                aria-pressed={manualPause}
                aria-label={
                  reducedMotion
                    ? 'Discipline autoplay is disabled while reduced motion is active'
                    : manualPause
                    ? 'Resume discipline autoplay'
                    : 'Pause discipline autoplay'
                }
                disabled={reducedMotion}
                onClick={() => setManualPause((paused) => !paused)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-control px-3.5 text-xs font-medium text-secondary hover:border-line-strong hover:text-primary transition-colors disabled:cursor-not-allowed disabled:opacity-70"
              >
                {reducedMotion ? (
                  <Pause className="h-4 w-4" />
                ) : manualPause ? (
                  <Play className="h-4 w-4" />
                ) : (
                  <Pause className="h-4 w-4" />
                )}
                {reducedMotion
                  ? 'Reduced Motion'
                  : manualPause
                  ? 'Resume autoplay'
                  : 'Pause autoplay'}
              </button>
            </div>
          </div>

          <div
            ref={disciplineCardRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsFocused(true);
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsFocused(false);
              }
            }}
            className="bg-surface border border-line rounded-2xl overflow-hidden"
          >
            {/* Interactive Tab Bar with Live Timer Progress */}
            <div
              role="tablist"
              aria-label="Portfolio disciplines"
              className="grid grid-cols-2 lg:grid-cols-4 border-b border-line"
            >
              {DISCIPLINES.map((item, idx) => {
                const isSelected = idx === activeTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(idx);
                      setManualPause(true);
                    }}
                    className={`relative text-left px-5 py-4 sm:px-6 sm:py-5 transition-colors border-r border-b lg:border-b-0 last:border-r-0 border-line ${
                      isSelected
                        ? 'text-primary'
                        : 'text-subtle hover:text-secondary hover:bg-control'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'discipline-tab-bg'}
                        transition={MOTION_SPRING.tactile}
                        aria-hidden="true"
                        className="absolute inset-0 bg-surface-raised"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-accent tabular-nums">
                        {item.index}
                      </span>
                      <span className="text-xs font-mono text-faint hidden sm:inline tabular-nums">
                        {item.focusStat}
                      </span>
                    </div>
                    <div className="relative z-10 font-subdisplay text-base sm:text-lg font-bold tracking-tight mt-1.5 truncate">
                      {item.shortLabel}
                    </div>

                    {isSelected && (
                      <div className="absolute bottom-0 left-0 right-0 z-10 h-[2px] bg-line overflow-hidden">
                        <motion.div
                          key={`progress-${activeTab}-${autoplayEnabled}`}
                          initial={reducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: autoplayEnabled ? TAB_DURATION_MS / 1000 : 0,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: 'left center' }}
                          className="h-full w-full bg-accent"
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Unified Expanded Atmospheric Discipline Stage with Preserved Sculpted Card Design */}
            <DisciplineEditorialStage
              discipline={currentDiscipline}
              naturalWidth={DISCIPLINE_IMAGE_META[currentDiscipline.id].width}
              naturalHeight={DISCIPLINE_IMAGE_META[currentDiscipline.id].height}
              onNavigate={onNavigate}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* 3. Selected Work Showcase (Live UI Mockups & Genuine Visual Edits Only) */}
      <ScrollReveal>
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-xl">
              <div className="font-hud text-xs font-medium uppercase tracking-[0.08em] text-accent tabular-nums">
                02. Selected Work · {String(projects.length).padStart(2, '0')} Projects
              </div>
              <h2 className="font-subdisplay text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.01em] leading-[1.04] text-primary">
                Selected projects—ride analysis, focus tools, and visual art.
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-end">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-accent transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Full Work Page</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, idx) => {
              const isInventoryCard = project.visualMode === 'inventory-mockup';
              return (
                <InteractiveCard
                  key={project.id}
                  as="article"
                  delay={Math.min(idx * MOTION_STAGGER.tight, 0.24)}
                  tiltMax={3}
                  lift={-5}
                  spotlightColor={
                    isInventoryCard
                      ? 'rgba(255, 255, 255, 0.08)'
                      : `${project.accentColor}1E`
                  }
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  ariaHasPopup="dialog"
                  ariaLabel={`Open ${project.title} project details`}
                  className="group w-full rounded-2xl overflow-hidden bg-surface border border-line hover:border-line-strong transition-colors cursor-pointer flex flex-col"
                >
                  {/* Live UI Mockup or Actual Visual Edit Artwork */}
                  <ProjectCardVisual project={project} compact />

                  <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-subtle">
                        <span className="font-mono text-accent tabular-nums">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        {project.year && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {project.year}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-subdisplay text-2xl font-bold tracking-[-0.01em] leading-[1.1] text-primary">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-line flex items-center justify-between text-xs font-medium">
                      <RollingText
                        className="text-secondary"
                        text={
                          project.interactiveDemo
                            ? 'Launch Interactive Preview'
                            : project.visualMode === 'screenshot-gallery'
                            ? 'View App Screenshots'
                            : project.visualMode === 'visual-art-diptych'
                            ? 'Inspect Artwork Study'
                            : project.visualMode === 'github-repo'
                            ? 'Inspect Repository'
                            : 'Open Project Details'
                        }
                      />
                      <ArrowUpRight className="w-4 h-4 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* 4. Approach & Interactive FAQ (Unified Full-Width Pure-Black Sculpted Portrait Stage) */}
      <ScrollReveal>
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Unified Full-Width Sculpted Architectural Card — true #000000 continuity with Gold-Rim Portrait */}
          <div className="rounded-[24px] bg-surface border border-line p-2 sm:p-2.5">
            <div className="relative isolate overflow-hidden rounded-[18px] bg-black">
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center">
                {/* Integrated Editorial Header & Story Lead */}
                <div className="md:col-span-7 p-6 sm:p-9 lg:p-12 md:pb-24 space-y-5">
                  <div className="inline-flex items-center gap-2 font-hud text-xs font-medium uppercase tracking-[0.1em] text-white/65">
                    <span className="text-[#FF5A36] font-semibold">
                      03. PROCESS &amp; QUESTIONS
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span>DUBAI STUDIO</span>
                  </div>

                  <h2 className="font-subdisplay text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.01em] leading-[1.03] text-[#F9F7F3] max-w-xl">
                    How I work, what I build, and where it is heading.
                  </h2>

                  <p className="text-sm sm:text-base text-white/72 leading-relaxed max-w-lg">
                    Built honestly in public on Linux, refined through real road rides,
                    and focused on crisp typography, tactile motion, and useful tools.
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-[#FF350D] hover:text-[#111111] backdrop-blur-md border border-white/15 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                    >
                      <span>More about my story &amp; Linux stack</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Untouched Full-Proportion Gold-Rim Portrait (1024×1536) on True #000000 Black */}
                <div className="md:col-span-5 relative flex items-end justify-center overflow-hidden">
                  <div
                    style={{ aspectRatio: '1024 / 1536' }}
                    className="relative w-full max-w-[440px] md:max-w-none mx-auto overflow-hidden"
                  >
                    <img
                      src={ASSETS.goldRimPortrait}
                      alt="Monochrome portrait of Rinshid Basheer with golden rim light"
                      loading="lazy"
                      className="block w-full h-full object-cover object-center select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Sculpted Bottom-Left Corner Pocket */}
              <div className="pointer-events-auto absolute bottom-0 left-0 z-20 bg-surface rounded-tr-[18px] pr-3 pt-2.5 pb-1 pl-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-full left-0"
                  style={{ transform: 'rotate(270deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-0 left-full"
                  style={{ transform: 'rotate(270deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  aria-label="Read Rinshid Basheer's full story"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-control hover:bg-control-hover border border-line text-[11px] font-hud font-semibold uppercase tracking-[0.08em] text-secondary hover:text-primary transition-colors"
                >
                  <span className="text-accent">STORY</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-subtle" />
                </button>
              </div>

              {/* Sculpted Bottom-Right Corner Pocket (Face-Safe over Dark Jacket) */}
              <div className="pointer-events-none absolute bottom-0 right-0 z-20 bg-surface rounded-tl-[18px] pl-3.5 pt-2.5 pb-1 pr-1.5 text-right max-w-[68%] sm:max-w-[340px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-full right-0"
                  style={{ transform: 'rotate(180deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-0 right-full"
                  style={{ transform: 'rotate(180deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <div className="font-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-accent leading-tight">
                  Studio Portrait
                </div>
                <div className="font-subdisplay text-base sm:text-xl font-bold tracking-[-0.01em] leading-[1.06] text-primary">
                  Built honestly in public, improved every ride.
                </div>
              </div>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-subdisplay text-xl sm:text-2xl font-semibold tracking-tight text-primary transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-accent border-accent text-accent-foreground'
                          : 'bg-surface border-line text-subtle group-hover:text-primary group-hover:border-line-strong'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={
                          reducedMotion
                            ? undefined
                            : {
                                opacity: 1,
                                height: 'auto',
                                transition: {
                                  duration: MOTION_DURATION.md,
                                  ease: MOTION_EASE.expoOut,
                                },
                              }
                        }
                        exit={
                          reducedMotion
                            ? undefined
                            : {
                                opacity: 0,
                                height: 0,
                                transition: {
                                  duration: MOTION_DURATION.sm,
                                  ease: MOTION_EASE.exit,
                                },
                              }
                        }
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pr-10 text-sm sm:text-[15px] text-muted leading-relaxed max-w-3xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}

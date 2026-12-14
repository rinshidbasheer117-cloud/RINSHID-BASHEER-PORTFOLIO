import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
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
  PROFILE,
  PROJECTS,
  type PageId,
  type ProjectItem,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import {
  InteractiveCard,
  MagneticAction,
  MaskReveal,
  ParallaxMedia,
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
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const TAB_DURATION_MS = 6500;
const DISCIPLINE_IMAGE_DIMENSIONS: Record<
  (typeof DISCIPLINES)[number]['id'],
  { width: number; height: number }
> = {
  'telemetry-motion': { width: 1024, height: 1536 },
  'cycling-culture': { width: 1084, height: 1439 },
  'visual-edits': { width: 256, height: 320 },
  'field-capture': { width: 1084, height: 1337 },
};

function DisciplineCopy({
  discipline,
  onNavigate,
}: {
  discipline: (typeof DISCIPLINES)[number];
  onNavigate: (page: PageId) => void;
}) {
  return (
    <>
      <div className="space-y-4">
        <div className="text-xs font-mono text-[#9A9A95]">
          Discipline {discipline.index} / 04
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F3]">
          {discipline.title}
        </h3>
        <p className="text-sm sm:text-base text-[#B5B5B0] leading-relaxed">
          {discipline.summary}
        </p>
      </div>

      <div className="space-y-4">
        <div className="text-xs font-medium text-[#8A8A85]">
          Key Focus Areas
        </div>
        <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {discipline.deliverables.map((line, i) => (
            <li
              key={line}
              className="py-3 flex items-center justify-between gap-4 text-sm text-[#E5E5E0]"
            >
              <span className="min-w-0 flex-1">{line}</span>
              <span className="shrink-0 font-mono text-xs text-[#7E7E79]">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 max-[360px]:flex-col max-[360px]:items-start">
          <div className="min-w-0 max-[360px]:w-full">
            <div className="font-display text-xl font-semibold text-[#F5F5F3] tabular-nums break-words">
              {discipline.focusStat}
            </div>
            <div className="text-xs text-[#8A8A85]">
              {discipline.focusLabel}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#FF350D] hover:text-white transition-colors whitespace-nowrap shrink-0 max-[360px]:self-start"
          >
            <span>View Work</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}

export function OverviewPage({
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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const disciplineCardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePortfolioReducedMotion();
  const autoplayEnabled = !reducedMotion && !manualPause && !isHovered && !isFocused && isInView && isDocumentVisible;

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
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(Boolean(entry?.isIntersecting));
    }, { threshold: 0.15 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.82, 460);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  };

  const currentDiscipline = DISCIPLINES[activeTab];

  return (
    <div className="space-y-24 sm:space-y-32 pb-20 sm:pb-28">
      {/* 1. Split Hero + Full-Width Metric Strip */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch [@media(orientation:landscape)_and_(max-height:500px)]:grid-cols-2 [@media(orientation:landscape)_and_(max-height:500px)]:gap-4">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#171717] border border-white/[0.08] rounded-2xl p-6 sm:p-10 lg:p-12">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A95]">
                <span className="text-[#FF350D] font-medium">{PROFILE.roleLine}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </div>

              <MaskReveal delay={MOTION_STAGGER.tight}>
                <h1 className="font-display text-[clamp(2.2rem,4.1vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5F3]">
                  {PROFILE.heroHeadline}
                </h1>
              </MaskReveal>

              <p className="text-base sm:text-[17px] text-[#B0B0AA] leading-relaxed max-w-xl">
                {PROFILE.heroLead}
              </p>
            </div>

            <div className="pt-10 flex flex-wrap items-center gap-4">
              <MagneticAction strength={6}>
                <motion.button
                  type="button"
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onNavigate('work')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF350D] hover:bg-[#E62E09] text-accent-foreground text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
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
                  className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F5F5F3] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <RollingText text="Visual Archive (12)" />
                  <ArrowUpRight className="w-4 h-4 text-[#9A9A95] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              </MagneticAction>
            </div>
          </div>

          {/* Right Matched-Height Visual Anchor (Cycling Studio Portrait with Parallax) */}
          <div className="lg:col-span-5 relative min-w-0 w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#171717] border border-white/[0.08] sm:min-h-[480px] lg:aspect-auto lg:min-h-0 [@media(orientation:landscape)_and_(max-height:500px)]:min-h-0 [@media(orientation:landscape)_and_(max-height:500px)]:max-h-[65dvh] [@media(orientation:landscape)_and_(max-height:500px)]:max-w-[52dvh] [@media(orientation:landscape)_and_(max-height:500px)]:mx-auto">
            <ParallaxMedia range={18} className="absolute inset-0 w-full h-full">
              <ResilientImage
                src={ASSETS.studioBikeHero}
                alt="Rinshid Basheer seated on carbon road bike under diagonal studio light"
                objectPosition="center 24%"
                loading="eager"
                width={1632}
                height={2048}
                className="h-full w-full object-cover [@media(orientation:landscape)_and_(max-height:500px)]:object-contain"
              />
            </ParallaxMedia>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-[#D5D5D0]">
                  {PROFILE.coordinates}
                </div>
                <div className="text-sm font-medium text-white mt-0.5">
                  Cycling Studio Frame · Dubai
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group text-xs font-medium text-[#F5F5F3] hover:text-[#FF350D] transition-colors underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <RollingText text="About Me" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {HERO_METRICS.map((item, idx) => (
            <InteractiveCard
              key={item.label}
              delay={idx * MOTION_STAGGER.tight}
              tiltMax={4}
              lift={-4}
              spotlightColor="rgba(255, 53, 13, 0.14)"
              className="bg-[#171717] border border-white/[0.08] hover:border-white/20 rounded-xl px-5 py-5 sm:px-6 sm:py-6 flex flex-col justify-between transition-colors"
            >
              <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F3] tabular-nums">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#9A9A95] mt-1.5">
                {item.label}
              </div>
            </InteractiveCard>
          ))}
        </div>
      </section>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="border-y border-white/[0.07] py-4 overflow-hidden bg-[#141414]"
      >
        <div className="marquee-track text-xs sm:text-sm text-[#8A8A85] tracking-wide">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 pr-8">
              <span>Bike-Ride Telemetry</span>
              <span className="text-[#FF350D]">·</span>
              <span>Ride Analysis & Coaching</span>
              <span className="text-[#FF350D]">·</span>
              <span>Focus & Task Tools</span>
              <span className="text-[#FF350D]">·</span>
              <span>Bike Listings Inventory</span>
              <span className="text-[#FF350D]">·</span>
              <span>Visual Edits & Poster Art</span>
              <span className="text-[#FF350D]">·</span>
              <span>Dubai Road Cycling</span>
              <span className="text-[#FF350D]">·</span>
              <span>Creative Builder & Designer</span>
              <span className="text-[#FF350D]">·</span>
              <span>Linux & Web Craft</span>
              <span className="text-[#FF350D]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Tabbed Disciplines Breakdown (Scene-Matched Practice Context) */}
      <ScrollReveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-medium text-[#FF350D]">
              01. Core Disciplines
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.08] text-[#F5F5F3]">
              Where cycling life, visual direction, and software craft meet.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="text-sm text-[#9A9A95] max-w-sm leading-relaxed">
              Each discipline below connects to the real road rides, photo edits, and
              interactive tools I am building.
            </p>
            <button
              type="button"
              aria-pressed={manualPause}
              aria-label={reducedMotion
                ? 'Discipline autoplay is disabled while reduced motion is active'
                : manualPause ? 'Resume discipline autoplay' : 'Pause discipline autoplay'}
              disabled={reducedMotion}
              onClick={() => setManualPause((paused) => !paused)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-[#D5D5D0] hover:border-[#FF350D] hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {reducedMotion ? <Pause className="h-4 w-4" /> : manualPause ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {reducedMotion ? 'Reduced Motion' : manualPause ? 'Resume autoplay' : 'Pause autoplay'}
            </button>
          </div>
        </div>

          <div
            ref={disciplineCardRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocused(true);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocused(false);
            }}
            className="bg-[#171717] border border-white/[0.08] rounded-2xl overflow-hidden"
          >
          {/* Interactive Tab Bar with Live Timer Progress */}
          <div
            role="tablist"
            aria-label="Portfolio disciplines"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/[0.08]"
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
                  className={`relative text-left px-5 py-4 sm:px-6 sm:py-5 transition-colors border-r border-b lg:border-b-0 last:border-r-0 border-white/[0.07] ${
                    isSelected
                      ? 'text-[#F5F5F3]'
                      : 'text-[#8F8F8A] hover:text-[#D5D5D0] hover:bg-white/[0.02]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'discipline-tab-bg'}
                      transition={MOTION_SPRING.tactile}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#1E1E1E]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#FF350D]">
                      {item.index}
                    </span>
                    <span className="text-xs font-mono text-[#6E6E6A] hidden sm:inline">
                      {item.focusStat}
                    </span>
                  </div>
                  <div className="relative z-10 font-display text-sm sm:text-base font-semibold mt-1.5 truncate">
                    {item.shortLabel}
                  </div>

                  {isSelected && (
                    <div className="absolute bottom-0 left-0 right-0 z-10 h-[2px] bg-white/10 overflow-hidden">
                      <motion.div
                        key={`progress-${activeTab}-${autoplayEnabled}`}
                        initial={reducedMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: autoplayEnabled ? TAB_DURATION_MS / 1000 : 0,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full w-full bg-[#FF350D]"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Discipline Content Panel */}
          <div className="relative overflow-hidden">
            <div
              aria-hidden="true"
              style={{ background: currentDiscipline.accentWash }}
              className="card-ambient-a pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[110px] opacity-55 transition-colors duration-700"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 items-stretch [@media(orientation:landscape)_and_(max-height:500px)]:grid-cols-2 [@media(orientation:landscape)_and_(max-height:500px)]:gap-4 [@media(orientation:landscape)_and_(max-height:500px)]:p-4">
              <div className="relative lg:col-span-6">
                <div aria-hidden="true" className="invisible grid pointer-events-none">
                  {DISCIPLINES.map((discipline) => (
                    <div
                      key={discipline.id}
                      style={{ gridArea: '1 / 1' }}
                      className="min-w-0 w-full flex flex-col justify-between space-y-8"
                    >
                      <DisciplineCopy discipline={discipline} onNavigate={onNavigate} />
                    </div>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDiscipline.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={reducedMotion ? undefined : {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: MOTION_DURATION.lg,
                        ease: MOTION_EASE.expoOut,
                      },
                    }}
                    exit={reducedMotion ? undefined : {
                      opacity: 0,
                      y: -10,
                      transition: {
                        duration: MOTION_DURATION.sm,
                        ease: MOTION_EASE.exit,
                      },
                    }}
                    className="absolute inset-0 flex flex-col justify-between space-y-8"
                  >
                    <DisciplineCopy
                      discipline={currentDiscipline}
                      onNavigate={onNavigate}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative min-w-0 mx-auto w-full lg:col-span-6 aspect-[3/4] rounded-xl overflow-hidden bg-[#111111] border border-white/[0.08] [@media(orientation:landscape)_and_(max-height:500px)]:max-h-[65dvh] [@media(orientation:landscape)_and_(max-height:500px)]:max-w-[48.75dvh]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDiscipline.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={reducedMotion ? undefined : {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: MOTION_DURATION.lg,
                        ease: MOTION_EASE.expoOut,
                      },
                    }}
                    exit={reducedMotion ? undefined : {
                      opacity: 0,
                      y: -10,
                      transition: {
                        duration: MOTION_DURATION.sm,
                        ease: MOTION_EASE.exit,
                      },
                    }}
                    className="absolute inset-0"
                  >
                    <ResilientImage
                      src={currentDiscipline.image}
                      alt={currentDiscipline.imageAlt}
                      objectPosition="center 22%"
                      {...DISCIPLINE_IMAGE_DIMENSIONS[currentDiscipline.id]}
                      className={`absolute inset-0 h-full w-full ${currentDiscipline.id === 'telemetry-motion' ? 'object-contain' : 'object-cover'} [@media(orientation:landscape)_and_(max-height:500px)]:object-contain`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none">
                      <span className="text-xs text-[#D5D5D0]">
                        {currentDiscipline.sceneCredit}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* 3. Selected Work Showcase (Live UI Mockups & Genuine Visual Edits Only) */}
      <ScrollReveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <div className="text-xs font-medium text-[#FF350D]">
              02. Selected Work
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.08] text-[#F5F5F3]">
              Eight selected projects—ride analysis, focus tools, and visual art.
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollTrack('left')}
              aria-label="Scroll projects left"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#1A1A1A] border border-white/10 text-[#F5F5F3] hover:border-[#FF350D] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('right')}
              aria-label="Scroll projects right"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#1A1A1A] border border-white/10 text-[#F5F5F3] hover:border-[#FF350D] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D5D5D0] hover:text-[#FF350D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Work Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {PROJECTS.map((project, idx) => (
            <InteractiveCard
              key={project.id}
              as="article"
              delay={Math.min(idx * MOTION_STAGGER.tight, 0.24)}
              tiltMax={3.2}
              lift={-6}
              spotlightColor={`${project.accentColor}26`}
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
              className="group snap-start shrink-0 w-[86vw] sm:w-[410px] lg:w-auto rounded-2xl overflow-hidden bg-[#171717] border border-white/[0.08] hover:border-white/25 transition-colors cursor-pointer flex flex-col"
            >
              {/* Floating color atmosphere inside each card */}
              <div
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="card-ambient-a pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full blur-[90px] opacity-20 group-hover:opacity-35 transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="card-ambient-b pointer-events-none absolute -bottom-20 -left-16 w-48 h-48 rounded-full blur-[95px] opacity-15 group-hover:opacity-28 transition-opacity duration-500"
              />

              {/* Live UI Mockup or Actual Visual Edit Artwork (No Personal Portraits) */}
              <ProjectCardVisual project={project} compact />

              <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#9A9A95]">
                    <span className="font-mono text-[#FF350D]">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F5F3] group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#A6A6A1] leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-medium">
                  <RollingText
                    className="text-[#D5D5D0]"
                    text={
                      project.interactiveDemo
                        ? 'Launch Interactive Preview'
                        : project.visualMode === 'screenshot-gallery'
                        ? 'View App Screenshots'
                        : project.visualMode === 'visual-art-diptych'
                        ? 'Inspect Artwork Study'
                        : 'Open Project Details'
                    }
                  />
                  <ArrowUpRight className="w-4 h-4 text-[#FF350D] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* 4. Approach & Interactive FAQ Accordion Split (Gold-Rim Personal Portrait) */}
      <ScrollReveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#171717] border border-white/[0.08]">
              <ParallaxMedia range={16} className="w-full h-full">
                <ResilientImage
                  src={ASSETS.goldRimPortrait}
                  alt="Monochrome portrait of Rinshid Basheer with golden rim light"
                  objectPosition="center 18%"
                  className="w-full h-full object-cover"
                />
              </ParallaxMedia>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 space-y-1">
                <div className="text-xs text-[#D5D5D0] font-mono">
                  Personal Studio Portrait
                </div>
                <div className="font-display text-lg font-semibold text-white">
                  Built honestly in public, improved every ride.
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F3] hover:text-[#FF350D] transition-colors"
            >
              <span>More about my story & Linux stack</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-[#FF350D]">
                03. Process & Questions
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-[#F5F5F3]">
                How I work, what I build, and where it is heading.
              </h2>
            </div>

            <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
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
                      <span className="font-display text-base sm:text-lg font-medium text-[#F5F5F3] group-hover:text-white transition-colors">
                        {faq.question}
                      </span>
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#FF350D] border-[#FF350D] text-accent-foreground'
                            : 'bg-[#191919] border-white/10 text-[#9A9A95] group-hover:text-white'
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
                          animate={reducedMotion ? undefined : {
                            opacity: 1,
                            height: 'auto',
                            transition: {
                              duration: MOTION_DURATION.md,
                              ease: MOTION_EASE.expoOut,
                            },
                          }}
                          exit={reducedMotion ? undefined : {
                            opacity: 0,
                            height: 0,
                            transition: {
                              duration: MOTION_DURATION.sm,
                              ease: MOTION_EASE.exit,
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-10 text-sm sm:text-[15px] text-[#A8A8A3] leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* 5. High-Impact Closing CTA Banner (Dawn Desert Fog Cycling Scene) */}
      <ScrollReveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#171717] min-h-[340px] sm:min-h-[380px] flex items-end">
          <ParallaxMedia range={22} className="absolute inset-0 w-full h-full">
            <ResilientImage
              src={ASSETS.desertMistWalk}
              alt="Rinshid walking road bicycle along fog-covered cycling track in the UAE"
              objectPosition="center 32%"
              className="w-full h-full object-cover"
            />
          </ParallaxMedia>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C]/92 via-[#0C0C0C]/70 to-[#0C0C0C]/35" />

          <div className="relative z-10 p-6 sm:p-12 lg:p-14 max-w-2xl space-y-5">
            <div className="text-xs font-mono text-[#FF350D]">
              Open for Collaborations · Dubai & Remote
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.06] text-white">
              Have a project, ride story, or interface worth building?
            </h2>
            <p className="text-sm sm:text-base text-[#D0D0CB] leading-relaxed max-w-lg">
              Reach out directly to collaborate on a web experience, cycling tool, or
              visual direction study.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <MagneticAction strength={6}>
                <motion.button
                  type="button"
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => onNavigate('contact')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF350D] hover:bg-[#E62E09] text-accent-foreground text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <RollingText text="Start a Conversation" />
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </MagneticAction>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-[#FF350D] transition-colors"
              >
                <RollingText text={`Follow ${PROFILE.handle}`} />
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>
    </div>
  );
}

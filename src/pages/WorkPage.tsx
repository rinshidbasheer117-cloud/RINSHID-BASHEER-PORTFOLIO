import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import {
  InteractiveCard,
  MaskReveal,
  RollingText,
  usePortfolioReducedMotion,
} from '../components/MotionPrimitives';
import { MOTION_SPRING, MOTION_STAGGER } from '../lib/motionTokens';

interface WorkPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Interactive Apps',
  'Visual Edits',
];

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const reducedMotion = usePortfolioReducedMotion();

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-20 sm:pb-28 space-y-12">
      {/* Header + Gliding Segmented Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-line">
        <div className="space-y-4 max-w-2xl">
          <div className="text-xs font-medium text-accent">
            Selected Work · {String(PROJECTS.length).padStart(2, '0')} Projects
          </div>
          <MaskReveal delay={MOTION_STAGGER.tight}>
            <h1 className="font-display text-[1.85rem] sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-primary">
              Cycling analysis, focus tools, and visual work.
            </h1>
          </MaskReveal>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Open a project for its details. Two ARC projects show captured app screens;
            previews without repository screenshots are clearly labeled mockups.
          </p>
        </div>

        {/* Trifecta-style Sliding Segmented Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-surface border border-line rounded-xl self-start lg:self-end"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`relative inline-flex min-h-11 items-center justify-center px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-accent-foreground font-semibold'
                    : 'text-subtle hover:text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'work-filter-pill'}
                    transition={MOTION_SPRING.tactile}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-accent"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Bento Grid: single-column portrait stack on mobile, 2-column on desktop */}
      <motion.div
        layout={!reducedMotion}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const isFullWidthShowcase =
              filter === 'All' && project.visualMode === 'visual-art-diptych';
            const isInventoryCard = project.visualMode === 'inventory-mockup';

            return (
              <InteractiveCard
                key={project.id}
                as="article"
                layout
                layoutId={`project-card-${project.id}`}
                delay={Math.min(idx * MOTION_STAGGER.tight, 0.24)}
                tiltMax={isFullWidthShowcase ? 2.2 : 3.2}
                lift={-6}
                spotlightColor={isInventoryCard ? 'rgba(255, 255, 255, 0.12)' : `${project.accentColor}24`}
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
                className={`group rounded-2xl overflow-hidden bg-surface border border-line hover:border-line-strong transition-colors cursor-pointer ${
                  isFullWidthShowcase
                    ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12'
                    : 'lg:col-span-6 flex flex-col'
                }`}
              >
                {/* Floating internal color atmosphere */}
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: isInventoryCard ? '#FFFFFF' : project.accentColor,
                  }}
                  className={`card-ambient-a pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[110px] transition-opacity duration-500 ${
                    isInventoryCard
                      ? 'opacity-[0.06] group-hover:opacity-[0.12]'
                      : 'opacity-18 group-hover:opacity-34'
                  }`}
                />
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: isInventoryCard ? '#FFFFFF' : project.accentColor,
                  }}
                  className={`card-ambient-b pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 rounded-full blur-[110px] transition-opacity duration-500 ${
                    isInventoryCard
                      ? 'opacity-[0.04] group-hover:opacity-[0.09]'
                      : 'opacity-12 group-hover:opacity-26'
                  }`}
                />

                <div className={isFullWidthShowcase ? 'lg:col-span-7' : ''}>
                  <ProjectCardVisual project={project} />
                </div>

                <div
                  className={`relative z-10 p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6 ${
                    isFullWidthShowcase ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
                      <span className="font-mono text-accent">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      {project.year && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </>
                      )}
                    </div>

                    <h2 className="font-subdisplay text-2xl sm:text-[30px] font-bold tracking-[-0.01em] leading-[1.08] text-primary">
                      {project.title}
                    </h2>

                    <p className="text-sm text-muted leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="text-xs text-subtle">
                      {project.tools.join(' · ')}
                    </div>

                    <div className="pt-4 border-t border-line flex items-center justify-between text-xs sm:text-sm font-medium">
                      <RollingText
                        className="text-primary"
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
                      <ArrowUpRight className="w-4 h-4 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { MaskReveal, usePortfolioReducedMotion } from '../components/MotionPrimitives';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_SPRING,
  MOTION_STAGGER,
} from '../lib/motionTokens';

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
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28 space-y-12">
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-line">
        <div className="space-y-4 max-w-2xl">
          <div className="text-xs font-medium text-accent">
            Selected Work · {String(PROJECTS.length).padStart(2, '0')} Projects
          </div>
          <MaskReveal delay={MOTION_STAGGER.tight}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-primary">
              Cycling analysis, focus tools, and visual work.
            </h1>
          </MaskReveal>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Open a project for its details. Two ARC projects show captured app screens;
            previews without repository screenshots are clearly labeled mockups.
          </p>
        </div>

        {/* Interactive Segmented Category Filter */}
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
                className={`inline-flex min-h-11 items-center justify-center px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-accent text-accent-foreground font-semibold'
                    : 'text-subtle hover:text-primary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Balanced 3-Project Editorial Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {filtered.map((project, idx) => {
          const isFullWidthShowcase =
            filter === 'All' && project.visualMode === 'visual-art-diptych';

          return (
            <motion.article
              key={project.id}
              layout={!reducedMotion}
              layoutId={reducedMotion ? undefined : `project-card-${project.id}`}
              initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.985 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -6, scale: 1.006 }}
              transition={{
                duration: MOTION_DURATION.lg,
                delay: idx * MOTION_STAGGER.tight,
                ease: MOTION_EASE.expoOut,
                layout: MOTION_SPRING.settle,
              }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`Open ${project.title} project details`}
              className={`group relative rounded-2xl overflow-hidden bg-surface border border-line hover:border-line-strong transition-colors cursor-pointer ${
                isFullWidthShowcase
                  ? 'md:col-span-12 grid grid-cols-1 lg:grid-cols-12'
                  : 'md:col-span-6 flex flex-col'
              }`}
            >
              {/* Floating internal color atmosphere */}
              <div
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="card-ambient-a pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[110px] opacity-18 group-hover:opacity-34 transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                style={{ backgroundColor: project.accentColor }}
                className="card-ambient-b pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 rounded-full blur-[110px] opacity-12 group-hover:opacity-26 transition-opacity duration-500"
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

                  <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">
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
                    <span className="text-primary">
                      {project.interactiveDemo
                        ? 'Launch Interactive Preview'
                        : project.visualMode === 'screenshot-gallery'
                        ? 'View App Screenshots'
                        : project.visualMode === 'visual-art-diptych'
                        ? 'Inspect Artwork Study'
                        : 'Open Project Details'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

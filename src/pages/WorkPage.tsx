import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { MaskReveal } from '../components/MotionPrimitives';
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

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28 space-y-12">
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/[0.08]">
        <div className="space-y-4 max-w-2xl">
          <div className="text-xs font-medium text-[#FF350D]">
            Selected Work · {String(PROJECTS.length).padStart(2, '0')} Projects
          </div>
          <MaskReveal delay={MOTION_STAGGER.tight}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[#F5F5F3]">
              Cycling analysis, focus tools, and visual work.
            </h1>
          </MaskReveal>
          <p className="text-sm sm:text-base text-[#A8A8A3] leading-relaxed">
            Open a project for its details. Two ARC projects show captured app screens;
            previews without repository screenshots are clearly labeled mockups.
          </p>
        </div>

        {/* Interactive Segmented Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#171717] border border-white/[0.08] rounded-xl self-start lg:self-end"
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
                    ? 'bg-[#FF350D] text-white'
                    : 'text-[#9A9A95] hover:text-[#F5F5F3]'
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
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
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
              className={`group relative rounded-2xl overflow-hidden bg-[#171717] border border-white/[0.08] hover:border-white/20 transition-colors cursor-pointer ${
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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A95]">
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

                  <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F3]">
                    {project.title}
                  </h2>

                  <p className="text-sm text-[#A8A8A3] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="text-xs text-[#8A8A85]">
                    {project.tools.join(' · ')}
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs sm:text-sm font-medium">
                    <span className="text-[#F5F5F3]">
                      {project.interactiveDemo
                        ? 'Launch Interactive Preview'
                        : project.visualMode === 'screenshot-gallery'
                        ? 'View App Screenshots'
                        : project.visualMode === 'visual-art-diptych'
                        ? 'Inspect Artwork Study'
                        : 'Open Project Details'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#FF350D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

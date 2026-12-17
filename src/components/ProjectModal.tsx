import { useEffect, useRef, useState } from 'react';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ASSETS, PROJECTS, type ProjectItem } from '../data/portfolio';
import { formatShortDate } from '../lib/githubProjects';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';
import { usePortfolioReducedMotion } from './MotionPrimitives';
import { TelemetryPreview } from './TelemetryPreview';
import { InventoryPreview } from './InventoryPreview';
import { ProjectCardVisual } from './ProjectCardVisual';
import { ParticlePosterEffect } from './ParticlePosterEffect';
import { OrbitalFlowEffect } from './OrbitalFlowEffect';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects?: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  projects = PROJECTS,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const reducedMotion = usePortfolioReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const isOpen = Boolean(project);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const activeElement = document.activeElement;
    returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>('button[aria-label="Close case study"]')
        ?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
    };
  }, [isOpen]);

  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? projects[(currentIdx - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;
  const updatedDateLabel = formatShortDate(
    project?.githubMeta?.pushedAt ?? project?.githubMeta?.updatedAt,
  );

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-backdrop"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={reducedMotion ? undefined : {
            opacity: 1,
            transition: { duration: MOTION_DURATION.md, ease: MOTION_EASE.expoOut },
          }}
          exit={reducedMotion ? undefined : {
            opacity: 0,
            transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
          }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
        >
          <motion.div
            layoutId={reducedMotion ? undefined : `project-card-${project.id}`}
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={reducedMotion ? undefined : {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: MOTION_DURATION.lg, ease: MOTION_EASE.expoOut },
            }}
            exit={reducedMotion ? undefined : {
              opacity: 0,
              y: 14,
              scale: 0.985,
              transition: { duration: MOTION_DURATION.md, ease: MOTION_EASE.exit },
            }}
            onClick={(e) => e.stopPropagation()}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-surface border border-line rounded-t-3xl sm:rounded-2xl shadow-2xl"
          >
            {/* Top Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-surface/92 backdrop-blur-md border-b border-line">
              <div className="flex items-center gap-2 text-xs text-subtle truncate">
                <span className="font-mono text-accent">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                {project.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </>
                )}
                {updatedDateLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums hidden sm:inline">
                      Updated {updatedDateLabel}
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-control text-primary hover:bg-control-strong transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={project.id}
                custom={slideDir}
                initial={reducedMotion ? false : { opacity: 0, x: slideDir * 20 }}
                animate={reducedMotion ? undefined : {
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: MOTION_DURATION.lg,
                    ease: MOTION_EASE.expoOut,
                  },
                }}
                exit={reducedMotion ? undefined : {
                  opacity: 0,
                  x: slideDir * -14,
                  transition: {
                    duration: MOTION_DURATION.sm,
                    ease: MOTION_EASE.exit,
                  },
                }}
                className="p-5 sm:p-8 space-y-8"
              >
                {/* Heading */}
                <div className="space-y-3">
                  <h2
                    id="project-modal-title"
                    className="font-subdisplay text-3xl sm:text-5xl font-bold tracking-tight leading-[1.04] text-primary"
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-subtle pt-1">
                    <span className="text-secondary font-medium">{project.role}</span>
                    <span aria-hidden="true">/</span>
                    {project.tools.map((tool, i) => (
                      <span key={tool} className="inline-flex items-center gap-2.5">
                        <span>{tool}</span>
                        {i < project.tools.length - 1 && (
                          <span aria-hidden="true" className="text-faint">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.repositoryUrl || project.liveUrl) && (
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 px-1 text-xs font-medium text-secondary hover:text-accent-soft transition-colors whitespace-nowrap"
                      >
                        <span>View public source repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 px-1 text-xs font-medium text-accent hover:text-primary transition-colors whitespace-nowrap"
                      >
                        <span>Open live deployment</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}

                {/* Interactive demo, authentic app captures, labeled mockup, or artwork */}
                {project.interactiveDemo === 'telemetry' ? (
                  <TelemetryPreview />
                ) : project.interactiveDemo === 'inventory' ? (
                  <InventoryPreview />
                ) : project.visualMode === 'screenshot-gallery' ? (
                  <div
                    role="group"
                    aria-label={
                      project.screenshotGroupAriaLabel ??
                      `${project.title} app captures with example ride data`
                    }
                    className="space-y-3"
                  >
                    <div className="text-[10px] font-mono tracking-[0.12em] text-accent-soft">
                      {project.screenshotGroupLabel ?? 'APP CAPTURES · EXAMPLE RIDE DATA'}
                    </div>
                    <div
                      className={`grid grid-cols-1 ${
                        project.screenshots?.length === 1 ? '' : 'sm:grid-cols-2'
                      } gap-4 items-start`}
                    >
                      {(project.screenshots ?? []).map((screen) => {
                        const w = screen.width ?? 1020;
                        const h = screen.height ?? 680;
                        return (
                          <figure key={screen.src} className="rounded-xl overflow-hidden bg-inset border border-line">
                            <div
                              style={{ aspectRatio: `${w} / ${h}` }}
                              className="w-full overflow-hidden flex items-center justify-center bg-[#0D0D0D]"
                            >
                              <ResilientImage
                                src={screen.src}
                                alt={screen.alt}
                                className="w-full h-full object-contain"
                                objectPosition={screen.objectPosition ?? 'center center'}
                                loading="eager"
                              />
                            </div>
                            <figcaption className="px-4 py-3 text-xs text-secondary border-t border-line">
                              {screen.label}
                            </figcaption>
                          </figure>
                        );
                      })}
                    </div>
                  </div>
                ) : project.visualMode === 'visual-art-diptych' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                    {(project.artworks ?? []).map((art) => {
                      const naturalAspect =
                        art.src === ASSETS.particleCyclist
                          ? '1024 / 1536'
                          : art.src === ASSETS.starTrailBike
                          ? '1122 / 1402'
                          : '4 / 5';
                      return (
                        <figure
                          key={art.src}
                          className="rounded-xl overflow-hidden bg-canvas border border-line"
                        >
                          <div
                            style={{ aspectRatio: naturalAspect }}
                            className="relative w-full overflow-hidden bg-inset"
                          >
                            <ResilientImage
                              src={art.src}
                              alt={art.alt}
                              className="w-full h-full object-cover"
                              objectPosition={art.objectPosition ?? 'center center'}
                              loading="eager"
                            />
                            {art.src === ASSETS.particleCyclist && (
                              <ParticlePosterEffect density="normal" />
                            )}
                            {art.src === ASSETS.starTrailBike && (
                              <OrbitalFlowEffect density="normal" />
                            )}
                          </div>
                          <figcaption className="px-4 py-3 text-xs text-secondary border-t border-line">
                            {art.label}
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                ) : (
                  <ProjectCardVisual project={project} />
                )}

                {/* Editorial Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-line">
                  <div className="space-y-2">
                    <h3 className="font-mono text-xs font-medium text-accent">01. The Challenge</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-mono text-xs font-medium text-accent">02. The Craft</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {project.craft}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-mono text-xs font-medium text-accent">03. The Outcome</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Prev / Next Navigation */}
                {prevProject && nextProject && (
                  <div className="flex items-center justify-between gap-4 pt-6 border-t border-line">
                    <button
                      type="button"
                      onClick={() => {
                        setSlideDir(-1);
                        onSelectProject(prevProject);
                      }}
                      className="inline-flex min-h-11 items-center gap-2 text-xs sm:text-sm text-muted hover:text-primary transition-colors min-w-0"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      <span className="truncate">{prevProject.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSlideDir(1);
                        onSelectProject(nextProject);
                      }}
                      className="inline-flex min-h-11 items-center gap-2 text-xs sm:text-sm text-muted hover:text-primary transition-colors min-w-0 text-right"
                    >
                      <span className="truncate">{nextProject.title}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

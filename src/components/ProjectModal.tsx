import { useEffect, useRef, useState } from 'react';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';
import { TelemetryPreview } from './TelemetryPreview';
import { InventoryPreview } from './InventoryPreview';
import { ProjectCardVisual } from './ProjectCardVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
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
      if (event.shiftKey && document.activeElement === first) {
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

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-backdrop"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: MOTION_DURATION.md, ease: MOTION_EASE.expoOut },
          }}
          exit={{
            opacity: 0,
            transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
          }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: MOTION_DURATION.lg, ease: MOTION_EASE.expoOut },
            }}
            exit={{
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
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#161616] border border-white/10 rounded-t-3xl sm:rounded-2xl shadow-2xl"
          >
            {/* Top Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#161616]/92 backdrop-blur-md border-b border-white/8">
              <div className="flex items-center gap-2 text-xs text-[#9A9A95] truncate">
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
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/8 text-[#F5F5F3] hover:bg-white/16 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={project.id}
                custom={slideDir}
                initial={{ opacity: 0, x: slideDir * 20 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: MOTION_DURATION.lg,
                    ease: MOTION_EASE.expoOut,
                  },
                }}
                exit={{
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
                    className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F3]"
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#A8A8A3] max-w-2xl leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8A8A85] pt-1">
                    <span className="text-[#D5D5D0] font-medium">{project.role}</span>
                    <span aria-hidden="true">/</span>
                    {project.tools.map((tool, i) => (
                      <span key={tool} className="inline-flex items-center gap-2.5">
                        <span>{tool}</span>
                        {i < project.tools.length - 1 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 px-1 text-xs font-medium text-[#D5D5D0] hover:text-[#FF6A45] transition-colors"
                  >
                    <span>View public source repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {/* Interactive demo, authentic app captures, labeled mockup, or artwork */}
                {project.interactiveDemo === 'telemetry' ? (
                  <TelemetryPreview />
                ) : project.interactiveDemo === 'inventory' ? (
                  <InventoryPreview />
                ) : project.visualMode === 'screenshot-gallery' ? (
                  <div role="group" aria-label={`${project.title} app captures with example ride data`} className="space-y-3">
                    <div className="text-[10px] font-mono tracking-[0.12em] text-[#FF906F]">
                      APP CAPTURES · EXAMPLE RIDE DATA
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {(project.screenshots ?? []).map((screen) => (
                        <figure key={screen.src} className="rounded-xl overflow-hidden bg-[#0C0C0C] border border-white/8">
                          <div className="h-[300px] sm:h-[380px] overflow-hidden flex items-center justify-center">
                            <ResilientImage
                              src={screen.src}
                              alt={screen.alt}
                              className="w-full h-full object-contain"
                              objectPosition={screen.objectPosition ?? 'center center'}
                              loading="eager"
                            />
                          </div>
                          <figcaption className="px-4 py-3 text-xs text-[#C5C5C0] border-t border-white/[0.06]">
                            {screen.label}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ) : project.visualMode === 'visual-art-diptych' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(project.artworks ?? []).map((art) => (
                      <figure
                        key={art.src}
                        className="rounded-xl overflow-hidden bg-[#111111] border border-white/8"
                      >
                        <div className="aspect-[4/5] overflow-hidden">
                          <ResilientImage
                            src={art.src}
                            alt={art.alt}
                            className="w-full h-full object-cover"
                            objectPosition={art.objectPosition ?? 'center center'}
                            loading="eager"
                          />
                        </div>
                        <figcaption className="px-4 py-3 text-xs text-[#C5C5C0] border-t border-white/[0.06]">
                          {art.label}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <ProjectCardVisual project={project} />
                )}

                {/* Editorial Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-white/8">
                  <div className="space-y-2">
                    <h3 className="text-xs font-medium text-[#FF350D]">01. The Challenge</h3>
                    <p className="text-sm text-[#B8B8B3] leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xs font-medium text-[#FF350D]">02. The Craft</h3>
                    <p className="text-sm text-[#B8B8B3] leading-relaxed">
                      {project.craft}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xs font-medium text-[#FF350D]">03. The Outcome</h3>
                    <p className="text-sm text-[#B8B8B3] leading-relaxed">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Prev / Next Navigation */}
                {prevProject && nextProject && (
                  <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/8">
                    <button
                      type="button"
                      onClick={() => {
                        setSlideDir(-1);
                        onSelectProject(prevProject);
                      }}
                      className="inline-flex min-h-11 items-center gap-2 text-xs sm:text-sm text-[#A8A8A3] hover:text-white transition-colors min-w-0"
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
                      className="inline-flex min-h-11 items-center gap-2 text-xs sm:text-sm text-[#A8A8A3] hover:text-white transition-colors min-w-0 text-right"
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

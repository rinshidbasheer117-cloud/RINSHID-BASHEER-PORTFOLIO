import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSETS,
  GALLERY_ITEMS,
  type GalleryItem,
  type GallerySeries,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { LightboxModal } from '../components/LightboxModal';
import { ParticlePosterEffect } from '../components/ParticlePosterEffect';
import { OrbitalFlowEffect } from '../components/OrbitalFlowEffect';
import {
  InteractiveCard,
  MaskReveal,
  usePortfolioReducedMotion,
} from '../components/MotionPrimitives';
import { MOTION_SPRING, MOTION_STAGGER } from '../lib/motionTokens';

type SeriesFilter = 'All' | GallerySeries;

const SERIES_FILTERS: { id: SeriesFilter; label: string; count: number }[] = [
  { id: 'All', label: 'All', count: GALLERY_ITEMS.length },
  {
    id: 'Cycling Scenes',
    label: 'Cycling Scenes',
    count: GALLERY_ITEMS.filter((i) => i.series === 'Cycling Scenes').length,
  },
  {
    id: 'Portraits',
    label: 'Portraits',
    count: GALLERY_ITEMS.filter((i) => i.series === 'Portraits').length,
  },
  {
    id: 'Visual Edits',
    label: 'Visual Edits',
    count: GALLERY_ITEMS.filter((i) => i.series === 'Visual Edits').length,
  },
];

export function VisualsPage() {
  const [series, setSeries] = useState<SeriesFilter>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reducedMotion = usePortfolioReducedMotion();

  const visibleItems: GalleryItem[] =
    series === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.series === series);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-20 sm:pb-28 space-y-12">
      {/* Editorial Header + Sliding Series Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-line">
        <div className="space-y-4 max-w-2xl">
          <div className="text-xs font-medium text-accent">
            Visual Archive · {GALLERY_ITEMS.length} Frames
          </div>
          <MaskReveal delay={MOTION_STAGGER.tight}>
            <h1 className="font-display text-[1.55rem] sm:text-3xl lg:text-[36px] font-extrabold uppercase tracking-[0.015em] leading-[1.14] text-primary">
              Cycling scenes, portraits, and visual edits.
            </h1>
          </MaskReveal>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Every photograph organized cleanly by scene—road cycling captures across
            Dubai, studio and architectural portraits, and experimental visual art edits.
            Click any frame to open fullscreen.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter visual archive by scene category"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-surface border border-line rounded-xl self-start lg:self-end"
        >
          {SERIES_FILTERS.map((tab) => {
            const active = series === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSeries(tab.id);
                  setLightboxIdx(null);
                }}
                aria-pressed={active}
                className={`relative inline-flex min-h-11 items-center justify-center px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-accent-foreground font-semibold'
                    : 'text-subtle hover:text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : 'visuals-filter-pill'}
                    transition={MOTION_SPRING.tactile}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-accent"
                  />
                )}
                <span className="relative z-10 inline-flex items-center">
                  {tab.label}
                  <span
                    className={`font-mono ml-1.5 tabular-nums ${
                      active ? 'text-accent-foreground/80' : 'text-subtle'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Media-First Responsive Masonry Grid with Interactive Tilt + Spotlight */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {visibleItems.map((item, idx) => (
          <InteractiveCard
            key={item.id}
            as="figure"
            delay={Math.min(idx * MOTION_STAGGER.tight, 0.25)}
            tiltMax={3.4}
            lift={-5}
            spotlightColor="rgba(255, 255, 255, 0.14)"
            onClick={(event) => {
              event.currentTarget.focus();
              setLightboxIdx(idx);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setLightboxIdx(idx);
              }
            }}
            role="button"
            tabIndex={0}
            ariaHasPopup="dialog"
            ariaLabel={`Open ${item.title} in fullscreen`}
            className="break-inside-avoid group rounded-2xl overflow-hidden bg-surface border border-line hover:border-line-strong transition-colors cursor-pointer"
          >
            <div
              className={`relative overflow-hidden bg-inset ${
                item.aspect === 'square'
                  ? 'aspect-square'
                  : item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : 'aspect-[4/5]'
              }`}
            >
              <ResilientImage
                src={item.image}
                alt={item.title}
                objectPosition={item.objectPosition}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              {item.image === ASSETS.particleCyclist && (
                <ParticlePosterEffect density="normal" />
              )}
              {item.image === ASSETS.starTrailBike && (
                <OrbitalFlowEffect density="normal" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 sm:opacity-65 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none" />

              <div className="absolute top-4 right-4 z-20 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span className="liquid-glass-nav inline-flex items-center justify-center w-9 h-9 rounded-full text-white">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <figcaption className="absolute bottom-0 inset-x-0 z-20 p-5 space-y-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
                <div className="flex items-center gap-2 text-[11px] text-white/80">
                  <span className="text-[#FF8A6E] font-medium">{item.series}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <div className="font-subdisplay text-2xl font-bold tracking-tight text-white">
                  {item.title}
                </div>
                <p className="text-xs text-white/75 line-clamp-2 pt-0.5">
                  {item.caption}
                </p>
              </figcaption>
            </div>
          </InteractiveCard>
        ))}
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}

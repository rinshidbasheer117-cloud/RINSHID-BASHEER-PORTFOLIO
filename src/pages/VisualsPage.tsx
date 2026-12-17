import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ASSETS,
  GALLERY_ITEMS,
  type GalleryItem,
  type GallerySeries,
} from '../data/portfolio';
import { LightboxModal } from '../components/LightboxModal';
import { ParticlePosterEffect } from '../components/ParticlePosterEffect';
import { OrbitalFlowEffect } from '../components/OrbitalFlowEffect';
import { SculptedPhotoCard } from '../components/SculptedPhotoCard';
import {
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

function useMasonryColumnCount() {
  const [cols, setCols] = useState(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCols(3);
      else if (window.innerWidth >= 640) setCols(2);
      else setCols(1);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return cols;
}

export function VisualsPage() {
  const [series, setSeries] = useState<SeriesFilter>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reducedMotion = usePortfolioReducedMotion();
  const columnCount = useMasonryColumnCount();

  const visibleItems: GalleryItem[] = useMemo(
    () =>
      series === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.series === series),
    [series],
  );

  // Shortest-column balanced distribution using each photo's exact natural height/width
  // so mixed portrait, square, and landscape frames align cleanly without disruption.
  const columns = useMemo(() => {
    const buckets: Array<Array<{ item: GalleryItem; index: number }>> =
      Array.from({ length: columnCount }, () => []);
    const heights = Array.from({ length: columnCount }, () => 0);

    visibleItems.forEach((item, index) => {
      let shortest = 0;
      for (let i = 1; i < columnCount; i++) {
        if (heights[i] < heights[shortest]) shortest = i;
      }
      buckets[shortest].push({ item, index });
      const normalizedHeight = item.height / Math.max(1, item.width);
      heights[shortest] += normalizedHeight + 0.14;
    });

    return buckets;
  }, [visibleItems, columnCount]);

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
            Every photograph framed to its exact natural orientation with sculpted
            corner pockets positioned away from faces and focal subjects. Click any
            frame to inspect fullscreen.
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

      {/* Balanced Orientation-Fitted Sculpted Masonry Grid */}
      <div
        className="grid gap-5 sm:gap-6 items-start"
        style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
      >
        {columns.map((column, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-5 sm:gap-6 min-w-0">
            {column.map(({ item, index }) => (
              <SculptedPhotoCard
                key={item.id}
                src={item.image}
                alt={item.imageAlt ?? item.title}
                title={item.title}
                kicker={item.series}
                meta={item.location}
                indexLabel={String(index + 1).padStart(2, '0')}
                variant={item.cutout}
                naturalWidth={item.width}
                naturalHeight={item.height}
                objectPosition={item.objectPosition}
                delay={Math.min(index * MOTION_STAGGER.tight, 0.24)}
                ariaLabel={`Open ${item.title} in fullscreen. ${
                  item.imageAlt ?? item.caption
                }`}
                onClick={(event) => {
                  event.currentTarget.focus();
                  setLightboxIdx(index);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setLightboxIdx(index);
                  }
                }}
                overlay={
                  <>
                    {item.image === ASSETS.particleCyclist && (
                      <ParticlePosterEffect density="normal" />
                    )}
                    {item.image === ASSETS.starTrailBike && (
                      <OrbitalFlowEffect density="normal" />
                    )}
                  </>
                }
              />
            ))}
          </div>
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

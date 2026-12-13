import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  GALLERY_ITEMS,
  type GalleryItem,
  type GallerySeries,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { LightboxModal } from '../components/LightboxModal';
import { MaskReveal, usePortfolioReducedMotion } from '../components/MotionPrimitives';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
} from '../lib/motionTokens';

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
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28 space-y-12">
      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-line">
        <div className="space-y-4 max-w-2xl">
          <div className="text-xs font-medium text-accent">
            Visual Archive · {GALLERY_ITEMS.length} Frames
          </div>
          <MaskReveal delay={MOTION_STAGGER.tight}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-primary">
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
                className={`inline-flex min-h-11 items-center justify-center px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-accent text-accent-foreground font-semibold'
                    : 'text-subtle hover:text-primary'
                }`}
              >
                {tab.label}{' '}
                <span
                  className={`font-mono ml-1 tabular-nums ${
                    active ? 'text-accent-foreground/80' : 'text-subtle'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Media-First Responsive Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {visibleItems.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            whileHover={reducedMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: MOTION_DURATION.xl,
              delay: Math.min(idx * MOTION_STAGGER.tight, 0.27),
              ease: MOTION_EASE.expoOut,
            }}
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
            aria-haspopup="dialog"
            aria-label={`Open ${item.title} in fullscreen`}
            className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-surface border border-line hover:border-line-strong transition-colors cursor-pointer"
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
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 sm:opacity-65 group-hover:opacity-95 transition-opacity duration-300" />

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="liquid-glass-nav inline-flex items-center justify-center w-9 h-9 rounded-full text-white">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <figcaption className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                <div className="flex items-center gap-2 text-[11px] text-secondary">
                  <span className="text-accent font-medium">{item.series}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <div className="font-display text-lg font-semibold text-white">
                  {item.title}
                </div>
                <p className="text-xs text-muted line-clamp-2 pt-0.5">
                  {item.caption}
                </p>
              </figcaption>
            </div>
          </motion.figure>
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

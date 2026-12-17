import { useEffect, useRef, useState } from 'react';
import { usePortfolioReducedMotion } from './MotionPrimitives';
import { ASSETS, type ProjectItem } from '../data/portfolio';
import { formatMonthYear } from '../lib/githubProjects';
import { ResilientImage } from './ResilientImage';
import { ParticlePosterEffect } from './ParticlePosterEffect';
import { OrbitalFlowEffect } from './OrbitalFlowEffect';

interface ProjectCardVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

function TelemetryCardMockup({
  project,
  compact,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const [tick, setTick] = useState(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const reducedMotion = usePortfolioReducedMotion();
  const canTick = !reducedMotion && isDocumentVisible && isInView;

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    const target = cardRef.current;
    if (!target) return;
    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.1 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canTick) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 6);
    }, 1400);
    return () => window.clearInterval(id);
  }, [canTick]);

  const speeds = [38.2, 38.9, 39.4, 40.1, 39.6, 38.7];
  const cadences = [91, 93, 94, 96, 94, 92];
  const watts = [278, 289, 296, 314, 302, 284];
  const label = project.title.split(' — ')[0];

  return (
    <div
      ref={cardRef}
      className={`relative w-full ${
        compact ? 'min-h-[256px] sm:min-h-[288px]' : 'min-h-[288px] sm:min-h-[320px]'
      } bg-[#0D0D0D] overflow-hidden p-5 sm:p-6 flex flex-col justify-between border-b border-white/[0.08]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono text-[#9A9A95]">
        <span className="truncate tracking-wider text-[#D5D5D0]">{label.toUpperCase()}</span>
        <span className="text-[#FF8A6E] shrink-0">UI MOCKUP · SAMPLE VALUES</span>
      </div>

      <div className="relative z-10 my-auto py-2">
        <svg viewBox="0 0 360 74" className="w-full h-16 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="velo-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF350D" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FF350D" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M0 58 C 45 50, 72 34, 118 38 C 164 42, 194 14, 244 20 C 292 26, 318 8, 360 12 L 360 74 L 0 74 Z"
            fill="url(#velo-curve-fill)"
          />
          <path
            d="M0 58 C 45 50, 72 34, 118 38 C 164 42, 194 14, 244 20 C 292 26, 318 8, 360 12"
            fill="none"
            stroke="#FF350D"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="244" cy="20" r="3" fill="#F5F5F3" />
          <circle cx="360" cy="12" r="3.5" fill="#FF350D" />
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-3 pt-3 border-t border-white/10">
        <div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F5F5F3] tabular-nums">
            {speeds[tick].toFixed(1)}
          </div>
          <div className="text-[11px] text-[#8C8C87]">km/h</div>
        </div>
        <div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F5F5F3] tabular-nums">
            {cadences[tick]}
          </div>
          <div className="text-[11px] text-[#8C8C87]">rpm</div>
        </div>
        <div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#FF350D] tabular-nums">
            {watts[tick]}
          </div>
          <div className="text-[11px] text-[#8C8C87]">watts</div>
        </div>
      </div>
    </div>
  );
}

function InventoryCardMockup({ compact }: { compact?: boolean }) {
  const miniRows = [
    {
      sku: 'RB-104',
      bike: 'Factor O2 VAM',
      flow: 'Jan 08 → Jan 18',
      asking: 'AED 13,800',
      status: 'Listing',
      statusColor: 'text-[#FF8A6E]',
    },
    {
      sku: 'RB-109',
      bike: 'Allez Sprint',
      flow: 'Jan 19 → Jan 29',
      asking: 'AED 7,200',
      status: 'Available',
      statusColor: 'text-emerald-300',
    },
    {
      sku: 'RB-112',
      bike: 'Ultimate CF SL',
      flow: 'Feb 02 → Feb 12',
      asking: 'AED 9,600',
      status: 'Inspection',
      statusColor: 'text-amber-200',
    },
  ];

  return (
    <div
      className={`relative w-full ${
        compact ? 'min-h-[268px] sm:h-72' : 'min-h-[290px] sm:h-80'
      } bg-[#0E0E10] overflow-hidden p-5 sm:p-6 flex flex-col justify-between gap-4 border-b border-white/[0.08]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono text-[#9A9A95]">
        <span className="tracking-wider text-[#D5D5D0]">CYCLELEDGER</span>
        <span className="text-[#FF8A6E] shrink-0">UI MOCKUP · SAMPLE DATA</span>
      </div>

      <div className="relative z-10 rounded-xl bg-[#141417] border border-white/[0.08] overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-3.5 py-2 bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono text-[#8A8A85]">
          <span className="col-span-5">MODEL</span>
          <span className="col-span-4 text-right">ASKING</span>
          <span className="col-span-3 text-right">STAGE</span>
        </div>
        <div className="divide-y divide-white/[0.06]">
          {miniRows.map((row) => (
            <div key={row.sku} className="grid grid-cols-12 gap-2 items-center px-3.5 py-2.5 text-xs">
              <div className="col-span-5 min-w-0">
                <div className="text-[#F5F5F3] font-medium truncate">{row.bike}</div>
                <div className="font-mono text-[10px] text-[#7E7E79] truncate">{row.flow}</div>
              </div>
              <div className="col-span-4 text-right font-mono text-[11px] font-semibold text-[#F5F5F3] tabular-nums whitespace-nowrap">
                {row.asking}
              </div>
              <div className="col-span-3 text-right">
                <span className={`font-mono text-[11px] font-medium ${row.statusColor} truncate block`}>
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] text-[#8A8A85]">
        <span className="truncate">Purchase → Service → Inspection → Listing</span>
        <span className="font-mono text-[#D0D0CB] tabular-nums shrink-0">5 stages</span>
      </div>
    </div>
  );
}

function FocusFlowMockup({ compact }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full ${
        compact ? 'min-h-[256px] sm:min-h-[288px]' : 'min-h-[288px] sm:min-h-[320px]'
      } bg-[#0D0D0F] overflow-hidden p-5 sm:p-6 flex flex-col justify-between border-b border-white/[0.08]`}
    >
      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono text-[#9A9A95]">
        <span className="tracking-wider text-[#D5D5D0]">FOCUSBEAT</span>
        <span className="text-[#C4B5FD] shrink-0">UI MOCKUP · PHASE 1</span>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3 items-stretch my-auto py-4">
        <div className="rounded-xl bg-[#15141A] border border-white/[0.08] p-4 flex flex-col justify-between min-h-32">
          <div className="text-[10px] font-mono text-[#9A9A95]">NEXT TASK</div>
          <div>
            <div className="text-sm sm:text-base font-semibold text-[#F5F5F3]">Choose a task</div>
            <div className="text-[11px] text-[#8C8C87] mt-1">Prioritized task list</div>
          </div>
          <div className="h-1 bg-white/10 overflow-hidden">
            <div className="w-2/5 h-full bg-[#A78BFA]" />
          </div>
        </div>
        <div className="rounded-xl bg-[#15141A] border border-white/[0.08] p-4 flex flex-col justify-between min-h-32">
          <div className="text-[10px] font-mono text-[#9A9A95]">FOCUS SESSION</div>
          <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#F5F5F3] tabular-nums">
            25:00
          </div>
          <div className="flex items-center gap-4 pt-2 border-t border-white/[0.08] text-[11px] font-mono">
            <span className="text-[#C4B5FD] border-b border-[#A78BFA] pb-0.5">Focus</span>
            <span className="text-[#7E7E79] pb-0.5">Break</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] text-[#8A8A85]">
        <span>Tasks · sessions · progress</span>
        <span className="font-mono text-[#C4B5FD] shrink-0">EXAMPLE UI</span>
      </div>
    </div>
  );
}

function CycleWorksMockup({ compact }: { compact?: boolean }) {
  const stages = ['Service', 'Inspection', 'Listing', 'Available', 'Sold'];

  return (
    <div
      className={`relative w-full ${
        compact ? 'min-h-[256px] sm:min-h-[288px]' : 'min-h-[288px] sm:min-h-[320px]'
      } bg-[#0D0D0D] overflow-hidden p-5 sm:p-6 flex flex-col justify-between border-b border-white/[0.08]`}
    >
      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono text-[#9A9A95]">
        <span className="tracking-wider text-[#D5D5D0]">CYCLEWORKS</span>
        <span className="text-[#FF8A6E] shrink-0">UI MOCKUP · WORKFLOW</span>
      </div>

      <div className="relative z-10 space-y-4">
        <div>
          <div className="text-[10px] font-mono text-[#8A8A85]">BIKE LIFECYCLE</div>
          <h4 className="font-subdisplay text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F3] mt-1">
            Operations pipeline
          </h4>
        </div>
        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {stages.map((stage, index) => (
            <div key={stage} className="flex items-center justify-between gap-3 py-1.5">
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    index === 0 ? 'text-[#FF8A6E]' : 'text-[#6E6E6A]'
                  }`}
                >
                  0{index + 1}
                </span>
                <span className={`text-xs sm:text-sm ${index === 0 ? 'text-[#F5F5F3] font-medium' : 'text-[#9A9A95]'}`}>
                  {stage}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E6A]">
                {index === 0 ? 'ACTIVE' : 'QUEUE'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] text-[#8A8A85]">
        <span>Bike records · commissions · sales history</span>
        <span className="font-mono text-[#D0D0CB] tabular-nums shrink-0">5 stages</span>
      </div>
    </div>
  );
}

function ScreenshotGalleryMockup({
  project,
  compact,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const screenshots = (project.screenshots ?? []).slice(0, 2);
  const label = project.title.toUpperCase();

  // Compute proportional grid columns from natural aspect ratios so portrait + landscape
  // pairs (e.g., 731x1024 + 1024x720) sit side-by-side in harmony without distortion.
  const firstRatio =
    screenshots[0]?.width && screenshots[0]?.height
      ? screenshots[0].width / screenshots[0].height
      : 1;
  const secondRatio =
    screenshots[1]?.width && screenshots[1]?.height
      ? screenshots[1].width / screenshots[1].height
      : 1;
  const bothLandscape = firstRatio > 1.15 && secondRatio > 1.15;

  return (
    <div
      role="group"
      aria-label={
        project.screenshotGroupAriaLabel ??
        `${project.title} app screenshots, example ride data`
      }
      className={`relative w-full ${
        compact ? 'min-h-[260px] sm:min-h-[288px]' : 'min-h-[288px] sm:min-h-[320px]'
      } bg-[#090909] overflow-hidden p-3 sm:p-4 flex flex-col justify-between gap-3 border-b border-white/[0.08]`}
    >
      <div className="flex items-center justify-between gap-3 px-1 text-[10px] sm:text-[11px] font-mono text-[#9A9A95]">
        <span className="truncate tracking-wider text-[#D5D5D0]">{label}</span>
        <span className="text-[#FF8A6E] shrink-0">
          {project.screenshotGroupLabel ?? 'APP CAPTURES · EXAMPLE DATA'}
        </span>
      </div>

      {screenshots.length === 1 || bothLandscape ? (
        <div
          className={`grid ${
            screenshots.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
          } gap-2.5 items-center my-auto`}
        >
          {screenshots.map((screen) => {
            const w = screen.width ?? 1020;
            const h = screen.height ?? 680;
            return (
              <figure
                key={screen.src}
                style={{ aspectRatio: `${w} / ${h}` }}
                className="relative w-full overflow-hidden rounded-lg bg-[#111111] border border-white/[0.08]"
              >
                <ResilientImage
                  src={screen.src}
                  alt={screen.alt}
                  objectPosition={screen.objectPosition ?? 'center center'}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 px-2 py-1 bg-gradient-to-t from-black/90 to-transparent text-[9px] sm:text-[10px] font-medium text-white/90 truncate">
                  {screen.label}
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        <div
          className="grid gap-2.5 items-center my-auto"
          style={{
            gridTemplateColumns: `${firstRatio.toFixed(2)}fr ${secondRatio.toFixed(2)}fr`,
          }}
        >
          {screenshots.map((screen) => {
            const w = screen.width ?? 1024;
            const h = screen.height ?? 1024;
            return (
              <figure
                key={screen.src}
                style={{ aspectRatio: `${w} / ${h}` }}
                className="relative w-full overflow-hidden rounded-lg bg-[#111111] border border-white/[0.08]"
              >
                <ResilientImage
                  src={screen.src}
                  alt={screen.alt}
                  objectPosition={screen.objectPosition ?? 'center center'}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 px-2 py-1 bg-gradient-to-t from-black/90 to-transparent text-[9px] sm:text-[10px] font-medium text-white/90 truncate">
                  {screen.label}
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}
    </div>
  );
}

function VisualArtDiptych({
  project,
  compact,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const artworks = project.artworks ?? [];

  return (
    <div
      className={`relative w-full bg-[#0B0B0B] overflow-hidden grid grid-cols-2 items-center ${
        compact ? 'gap-1.5 p-2' : 'gap-2.5 p-2.5 sm:p-3'
      } border-b border-white/[0.08]`}
    >
      {artworks.map((art) => {
        const isParticlePoster = art.src === ASSETS.particleCyclist;
        const isStarTrail = art.src === ASSETS.starTrailBike;
        // Preserve each artwork's true natural aspect ratio (2:3 vs 4:5) with zero distortion
        const naturalAspect = isParticlePoster
          ? '1024 / 1536'
          : isStarTrail
          ? '1122 / 1402'
          : '4 / 5';
        return (
          <div
            key={art.src}
            style={{ aspectRatio: naturalAspect }}
            className="relative w-full overflow-hidden rounded-xl bg-[#090909]"
          >
            <ResilientImage
              src={art.src}
              alt={art.alt}
              objectPosition={art.objectPosition ?? 'center center'}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {isParticlePoster && <ParticlePosterEffect density="compact" />}
            {isStarTrail && <OrbitalFlowEffect density="compact" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-2.5 left-3 right-3 z-20 text-[11px] font-medium text-white/90 truncate">
              {art.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GithubRepoCardVisual({
  project,
  compact,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const meta = project.githubMeta;
  const updatedLabel = formatMonthYear(meta?.pushedAt ?? meta?.updatedAt);
  const rows = [
    {
      idx: '01',
      label: 'Primary Stack',
      value: meta?.language ?? 'Web / Source',
      active: true,
    },
    {
      idx: '02',
      label: 'Default Branch',
      value: meta?.defaultBranch ?? 'main',
      active: false,
    },
    {
      idx: '03',
      label: project.liveUrl ? 'Deployment' : 'Visibility',
      value: project.liveUrl ? 'Live Web Preview' : 'Public Source',
      active: Boolean(project.liveUrl),
    },
  ];

  return (
    <div
      className={`relative w-full ${
        compact ? 'min-h-[256px] sm:min-h-[288px]' : 'min-h-[288px] sm:min-h-[320px]'
      } bg-[#0D0D0D] overflow-hidden p-5 sm:p-6 flex flex-col justify-between border-b border-white/[0.08]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-hud text-[#9A9A95] uppercase tracking-[0.08em]">
        <span className="truncate text-[#D5D5D0]">
          {meta?.repoName ?? project.title}
        </span>
        <span className="text-[#FF8A6E] shrink-0 tabular-nums">
          {updatedLabel ? `GITHUB · ${updatedLabel}` : 'GITHUB REPO'}
        </span>
      </div>

      <div className="relative z-10 space-y-4 my-auto py-3">
        <div>
          <div className="font-hud text-[10px] uppercase tracking-[0.1em] text-[#8A8A85]">
            AUTO-SYNCED REPOSITORY
          </div>
          <h4 className="font-subdisplay text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F3] mt-1 truncate">
            {project.title}
          </h4>
        </div>

        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {rows.map((row) => (
            <div
              key={row.idx}
              className="flex items-center justify-between gap-3 py-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-hud text-[11px] tabular-nums shrink-0 ${
                    row.active ? 'text-[#FF8A6E]' : 'text-[#6E6E6A]'
                  }`}
                >
                  {row.idx}
                </span>
                <span className="text-xs sm:text-sm text-[#9A9A95] truncate">
                  {row.label}
                </span>
              </div>
              <span
                className={`font-hud text-[11px] uppercase tracking-[0.06em] truncate ${
                  row.active ? 'text-[#F5F5F3] font-semibold' : 'text-[#B5B5B0]'
                }`}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-hud text-[#8A8A85]">
        <span className="truncate">{meta?.fullName ?? 'github.com/rinshidbasheer117-cloud'}</span>
        <span className="text-[#D0D0CB] tabular-nums shrink-0">
          {meta && meta.stars > 0
            ? `${meta.stars} ${meta.stars === 1 ? 'star' : 'stars'}`
            : meta && meta.sizeKb > 0
            ? `${meta.sizeKb} KB`
            : 'Synced'}
        </span>
      </div>
    </div>
  );
}

export function ProjectCardVisual({ project, compact }: ProjectCardVisualProps) {
  if (project.visualMode === 'telemetry-mockup') {
    return <TelemetryCardMockup project={project} compact={compact} />;
  }
  if (project.visualMode === 'inventory-mockup') {
    return <InventoryCardMockup compact={compact} />;
  }
  if (project.visualMode === 'focus-flow-mockup') {
    return <FocusFlowMockup compact={compact} />;
  }
  if (project.visualMode === 'cycleworks-mockup') {
    return <CycleWorksMockup compact={compact} />;
  }
  if (project.visualMode === 'screenshot-gallery') {
    return <ScreenshotGalleryMockup project={project} compact={compact} />;
  }
  if (project.visualMode === 'github-repo') {
    return <GithubRepoCardVisual project={project} compact={compact} />;
  }
  return <VisualArtDiptych project={project} compact={compact} />;
}

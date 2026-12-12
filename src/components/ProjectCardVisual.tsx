import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectCardVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

function TelemetryCardMockup({ compact }: { compact?: boolean }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 6);
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  const speeds = [38.2, 38.9, 39.4, 40.1, 39.6, 38.7];
  const cadences = [91, 93, 94, 96, 94, 92];
  const watts = [278, 289, 296, 314, 302, 284];

  return (
    <div
      className={`relative w-full ${
        compact ? 'h-64 sm:h-72' : 'h-72 sm:h-80'
      } bg-[#0D0D0D] overflow-hidden p-5 sm:p-6 flex flex-col justify-between border-b border-white/[0.06]`}
    >
      {/* Subtle geometric telemetry grid & ember dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div
        aria-hidden="true"
        className="card-ambient-a pointer-events-none absolute -top-10 right-6 w-40 h-40 rounded-full bg-[#FF350D]/25 blur-[64px]"
      />

      {/* Top HUD Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9A9A95]">
        <span>VELOPULSE HUD</span>
        <span className="text-[#FF350D]">LIVE UI MOCKUP</span>
      </div>

      {/* Center Pace Curve SVG */}
      <div className="relative z-10 my-auto py-2">
        <svg
          viewBox="0 0 360 74"
          className="w-full h-16 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="velo-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF350D" stopOpacity="0.34" />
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
          <circle cx="244" cy="20" r="3.5" fill="#F5F5F3" />
          <circle cx="360" cy="12" r="4" fill="#FF350D" />
        </svg>
      </div>

      {/* Bottom Tabular Ride Metrics */}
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
    },
    {
      sku: 'RB-109',
      bike: 'Allez Sprint',
      flow: 'Jan 19 → Jan 29',
      asking: 'AED 7,200',
      status: 'Available',
    },
    {
      sku: 'RB-112',
      bike: 'Ultimate CF SL',
      flow: 'Feb 02 → Feb 12',
      asking: 'AED 9,600',
      status: 'Inspection',
    },
  ];

  return (
    <div
      className={`relative w-full ${
        compact ? 'h-64 sm:h-72' : 'h-72 sm:h-80'
      } bg-[#0D0D0D] overflow-hidden p-5 sm:p-6 flex flex-col justify-between border-b border-white/[0.06]`}
    >
      <div
        aria-hidden="true"
        className="card-ambient-b pointer-events-none absolute -bottom-10 -right-8 w-44 h-44 rounded-full bg-[#EA580C]/20 blur-[68px]"
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#9A9A95]">
        <span>CYCLELEDGER SCHEMA</span>
        <span className="text-[#EA580C]">+50% MARKUP RULE</span>
      </div>

      {/* Mini Structured Data Table Mockup */}
      <div className="relative z-10 rounded-xl bg-[#151515] border border-white/[0.08] overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-3.5 py-2 border-b border-white/[0.07] text-[10px] font-mono text-[#7E7E79]">
          <span className="col-span-5">MODEL</span>
          <span className="col-span-4 text-right">ASKING</span>
          <span className="col-span-3 text-right">STAGE</span>
        </div>
        <div className="divide-y divide-white/[0.06]">
          {miniRows.map((row) => (
            <div
              key={row.sku}
              className="grid grid-cols-12 gap-2 items-center px-3.5 py-2.5 text-xs"
            >
              <div className="col-span-5 min-w-0">
                <div className="text-[#F5F5F3] font-medium truncate">{row.bike}</div>
                <div className="font-mono text-[10px] text-[#7E7E79] truncate">
                  {row.flow}
                </div>
              </div>
              <div className="col-span-4 text-right font-mono text-[11px] text-[#FF350D] tabular-nums whitespace-nowrap">
                {row.asking}
              </div>
              <div className="col-span-3 text-right text-[11px] text-[#C8C8C2] truncate">
                {row.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#8A8A85]">
        <span>Purchase → Service → Inspection → Listing</span>
        <span className="font-mono text-[#D0D0CB] tabular-nums">5 Stages</span>
      </div>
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
      className={`relative w-full ${
        compact ? 'h-64 sm:h-72' : 'h-72 sm:h-80'
      } bg-[#0B0B0B] overflow-hidden grid grid-cols-2 gap-1.5 p-1.5 border-b border-white/[0.06]`}
    >
      {artworks.map((art) => (
        <div
          key={art.src}
          className="relative overflow-hidden rounded-xl bg-[#111111]"
        >
          <ResilientImage
            src={art.src}
            alt={art.alt}
            objectPosition={art.objectPosition ?? 'center center'}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-medium text-[#E5E5E0] truncate">
            {art.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProjectCardVisual({ project, compact }: ProjectCardVisualProps) {
  if (project.visualMode === 'telemetry-mockup') {
    return <TelemetryCardMockup compact={compact} />;
  }
  if (project.visualMode === 'inventory-mockup') {
    return <InventoryCardMockup compact={compact} />;
  }
  return <VisualArtDiptych project={project} compact={compact} />;
}

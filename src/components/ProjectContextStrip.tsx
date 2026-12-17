import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectContextStripProps {
  photo: NonNullable<ProjectItem['contextPhoto']>;
}

export function ProjectContextStrip({ photo }: ProjectContextStripProps) {
  return (
    <figure className="relative z-10 grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 border-t border-line bg-surface px-3 py-2.5">
      <div className="h-16 overflow-hidden rounded-lg border border-line bg-inset">
        <ResilientImage
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="min-w-0 space-y-0.5">
        <div className="text-[9px] font-mono tracking-[0.1em] text-subtle">
          INSTAGRAM · @ri_ns_h_id
        </div>
        <div className="truncate text-xs font-medium text-secondary">
          {photo.label}
        </div>
      </figcaption>
    </figure>
  );
}

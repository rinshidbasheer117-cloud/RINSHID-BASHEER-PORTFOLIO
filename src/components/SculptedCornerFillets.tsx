export type SculptedCorner =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

/**
 * Unrotated native-coordinate 18x18 concave fillet paths with 2px solid overlap skirts
 * on both straight edges. Eliminates browser subpixel hairline seams between sculpted
 * corner pockets, their concave arcs, and the outer card bezel in both Day and Night themes.
 */
const FILLET_PATHS: Record<SculptedCorner, string> = {
  'top-left': 'M0 0 H18 V2 A16 16 0 0 0 2 18 H0 Z',
  'top-right': 'M0 0 H18 V18 H16 A16 16 0 0 0 0 2 Z',
  'bottom-right': 'M18 18 H0 V16 A16 16 0 0 0 16 0 H18 Z',
  'bottom-left': 'M0 18 H18 V16 A16 16 0 0 1 2 0 H0 Z',
};

const FILLET_POSITIONS: Record<SculptedCorner, [string, string]> = {
  'top-left': ['top-0 left-[calc(100%-2px)]', 'top-[calc(100%-2px)] left-0'],
  'top-right': ['top-0 right-[calc(100%-2px)]', 'top-[calc(100%-2px)] right-0'],
  'bottom-left': ['bottom-[calc(100%-2px)] left-0', 'bottom-0 left-[calc(100%-2px)]'],
  'bottom-right': ['bottom-[calc(100%-2px)] right-0', 'bottom-0 right-[calc(100%-2px)]'],
};

export function SculptedCornerFillets({ corner }: { corner: SculptedCorner }) {
  const path = FILLET_PATHS[corner];
  const [firstPos, secondPos] = FILLET_POSITIONS[corner];

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className={`pointer-events-none absolute block w-[18px] h-[18px] ${firstPos}`}
      >
        <path d={path} fill="var(--ui-surface)" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className={`pointer-events-none absolute block w-[18px] h-[18px] ${secondPos}`}
      >
        <path d={path} fill="var(--ui-surface)" />
      </svg>
    </>
  );
}

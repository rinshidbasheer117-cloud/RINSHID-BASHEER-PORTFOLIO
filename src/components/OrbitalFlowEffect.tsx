import { useEffect, useRef } from 'react';
import { usePortfolioReducedMotion } from './MotionPrimitives';

interface OrbitalArc {
  radiusRatio: number;
  angle: number;
  speed: number;
  arcLength: number;
  width: number;
  alpha: number;
  tone: 'blue' | 'gold' | 'white';
  wobble: number;
}

interface GroundStreak {
  xRatio: number;
  yRatio: number;
  length: number;
  speed: number;
  width: number;
  alpha: number;
  warm: boolean;
}

interface OrbitalFlowEffectProps {
  density?: 'compact' | 'normal' | 'hero';
  className?: string;
}

/**
 * Long-exposure orbital flow animation tailored to the Orbital Star-Trail Composite:
 * - Concentric sky arcs flowing smoothly around the tower pivot (cobalt blue on the left
 *   sweeping into warm amber-gold on the right)
 * - Perspective roadway light streaks gliding along the lower ground plane
 * - Keeps the central cyclist clear while reacting organically to pointer movement
 */
export function OrbitalFlowEffect({
  density = 'normal',
  className = '',
}: OrbitalFlowEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePortfolioReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isDocumentVisible = !document.hidden;

    const pointer = {
      nx: 0.5,
      ny: 0.4,
      active: false,
      boost: 1,
    };

    const arcCount = density === 'compact' ? 28 : density === 'hero' ? 62 : 46;
    const streakCount = density === 'compact' ? 14 : density === 'hero' ? 30 : 22;

    const createArc = (): OrbitalArc => {
      const r = Math.random();
      const tone: OrbitalArc['tone'] = r < 0.44 ? 'blue' : r < 0.86 ? 'gold' : 'white';
      return {
        radiusRatio: 0.16 + Math.random() * 0.68,
        angle: Math.random() * Math.PI * 2,
        speed: 0.0024 + Math.random() * 0.0046,
        arcLength: 0.18 + Math.random() * 0.42,
        width: 0.9 + Math.random() * 1.9,
        alpha: 0.24 + Math.random() * 0.42,
        tone,
        wobble: Math.random() * Math.PI * 2,
      };
    };

    const createStreak = (prewarm = false): GroundStreak => ({
      xRatio: prewarm ? Math.random() : Math.random() < 0.5 ? 0.46 + Math.random() * 0.08 : Math.random(),
      yRatio: 0.62 + Math.random() * 0.36,
      length: 18 + Math.random() * 44,
      speed: 0.45 + Math.random() * 1.15,
      width: 0.8 + Math.random() * 1.4,
      alpha: 0.18 + Math.random() * 0.34,
      warm: Math.random() < 0.72,
    });

    const arcs: OrbitalArc[] = Array.from({ length: arcCount }, createArc);
    const streaks: GroundStreak[] = Array.from({ length: streakCount }, () =>
      createStreak(true)
    );

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver =
      'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(parent);

    const intersectionObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting);
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(parent);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onPointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.nx = (event.clientX - rect.left) / rect.width;
      pointer.ny = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let time = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible || !isDocumentVisible || !width || !height) return;

      time += 0.016;
      const targetBoost = pointer.active ? 1.85 : 1;
      pointer.boost += (targetBoost - pointer.boost) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Pivot near the upper spire where the star trails orbit in the photograph
      const shiftX = pointer.active ? (pointer.nx - 0.5) * width * 0.04 : 0;
      const shiftY = pointer.active ? (pointer.ny - 0.5) * height * 0.03 : 0;
      const cx = width * 0.43 + shiftX;
      const cy = height * 0.02 + shiftY;
      const maxRadius = Math.hypot(width, height) * 0.62;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Clip sky orbital trails to upper atmospheric region (fade smoothly toward horizon)
      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i];
        arc.angle += arc.speed * pointer.boost;

        const r = arc.radiusRatio * maxRadius;
        const startA = arc.angle;
        const endA = arc.angle + arc.arcLength;

        // Only draw segments passing through the visible lower-semicircle sky dome (0.04*PI to 0.96*PI)
        const normMid = ((startA + endA) * 0.5) % (Math.PI * 2);
        const posMid = normMid < 0 ? normMid + Math.PI * 2 : normMid;
        if (posMid < 0.02 || posMid > Math.PI - 0.02) continue;

        // Compute horizontal position of midpoint to shift color from cobalt blue (left) to amber gold (right)
        const midX = cx + Math.cos(posMid) * r;
        const midY = cy + Math.sin(posMid) * r;

        // Keep sky arcs cleanly in the upper 52% of the frame so they orbit behind the rider
        if (midY > height * 0.52 || midY < -20) continue;

        const rightBias = Math.min(1, Math.max(0, midX / width));
        const horizonFade = Math.max(0, 1 - midY / (height * 0.54));
        const shimmer = 0.78 + 0.22 * Math.sin(time * 2.2 + arc.wobble);
        const alpha = arc.alpha * horizonFade * shimmer;
        if (alpha < 0.02) continue;

        const startX = cx + Math.cos(startA) * r;
        const startY = cy + Math.sin(startA) * r;
        const endX = cx + Math.cos(endA) * r;
        const endY = cy + Math.sin(endA) * r;

        const grad = ctx.createLinearGradient(startX, startY, endX, endY);
        if (rightBias > 0.52 || arc.tone === 'gold') {
          grad.addColorStop(0, 'rgba(251, 191, 36, 0)');
          grad.addColorStop(0.55, `rgba(245, 158, 11, ${alpha * 0.85})`);
          grad.addColorStop(1, `rgba(254, 240, 138, ${alpha})`);
        } else if (arc.tone === 'blue') {
          grad.addColorStop(0, 'rgba(37, 99, 235, 0)');
          grad.addColorStop(0.55, `rgba(56, 189, 248, ${alpha * 0.85})`);
          grad.addColorStop(1, `rgba(186, 230, 253, ${alpha})`);
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.6, `rgba(224, 242, 254, ${alpha * 0.7})`);
          grad.addColorStop(1, `rgba(255, 251, 235, ${alpha * 0.95})`);
        }

        ctx.beginPath();
        ctx.arc(cx, cy, r, startA, endA);
        ctx.strokeStyle = grad;
        ctx.lineWidth = arc.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Luminous leading spark at the tip of the orbital arc
        ctx.beginPath();
        ctx.arc(endX, endY, arc.width * 0.9, 0, Math.PI * 2);
        ctx.fillStyle =
          rightBias > 0.52 || arc.tone === 'gold'
            ? `rgba(254, 243, 199, ${alpha * 0.95})`
            : `rgba(224, 242, 254, ${alpha * 0.95})`;
        ctx.fill();
      }

      // Lower perspective roadway flow streaks fanning outward from horizon center
      const vpX = width * 0.5;
      const vpY = height * 0.48;

      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        const px = s.xRatio * width;
        const py = s.yRatio * height;
        const dx = px - vpX;
        const dy = py - vpY;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;

        const step = s.speed * pointer.boost;
        s.xRatio += (ux * step) / width;
        s.yRatio += (uy * step) / height;

        // Avoid crossing directly over the center cyclist body
        const inRiderCore =
          s.xRatio > 0.34 && s.xRatio < 0.66 && s.yRatio > 0.45 && s.yRatio < 0.88;

        if (
          s.xRatio < -0.1 ||
          s.xRatio > 1.1 ||
          s.yRatio > 1.08 ||
          s.yRatio < 0.56
        ) {
          streaks[i] = createStreak(false);
          streaks[i].xRatio = Math.random() < 0.5
            ? 0.08 + Math.random() * 0.28
            : 0.64 + Math.random() * 0.28;
          streaks[i].yRatio = 0.58 + Math.random() * 0.16;
          continue;
        }

        if (inRiderCore) continue;

        const edgeFade = Math.min(1, (s.yRatio - 0.56) * 4) * Math.max(0, 1 - (s.yRatio - 0.92) * 5);
        const a = s.alpha * edgeFade;
        if (a <= 0.01) continue;

        const tx = px - ux * s.length;
        const ty = py - uy * s.length;

        const grad = ctx.createLinearGradient(tx, ty, px, py);
        if (s.warm) {
          grad.addColorStop(0, 'rgba(245, 158, 11, 0)');
          grad.addColorStop(1, `rgba(253, 224, 71, ${a})`);
        } else {
          grad.addColorStop(0, 'rgba(148, 163, 184, 0)');
          grad.addColorStop(1, `rgba(226, 232, 240, ${a * 0.8})`);
        }

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [density, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 h-full w-full ${className}`}
    />
  );
}

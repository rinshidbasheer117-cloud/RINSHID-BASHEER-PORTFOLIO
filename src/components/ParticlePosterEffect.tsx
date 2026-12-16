import { useEffect, useRef } from 'react';
import { usePortfolioReducedMotion } from './MotionPrimitives';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  ember: boolean;
  phase: number;
}

interface ParticlePosterEffectProps {
  /** Compact density for smaller card previews vs full density for hero/lightbox */
  density?: 'compact' | 'normal' | 'hero';
  className?: string;
}

/**
 * Interactive dispersion canvas for the Particle Cyclist Poster:
 * Continuously detaches crisp white halftone dust and #FF350D ember sparks
 * along the cyclist's silhouette so particles visibly fly off the artwork,
 * accelerating with an aerodynamic wake on pointer hover/touch.
 */
export function ParticlePosterEffect({
  density = 'normal',
  className = '',
}: ParticlePosterEffectProps) {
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

    const pointer = { x: -999, y: -999, active: false, vx: 0, vy: 0 };

    const targetCount = density === 'compact' ? 48 : density === 'hero' ? 115 : 82;

    // Anchor zones along the cyclist silhouette (arm, helmet, torso, back, legs, rear wheel)
    const spawnAnchor = (): { x: number; y: number } => {
      const r = Math.random();
      if (r < 0.24) {
        // Outstretched top-right arm / glove
        return {
          x: (0.48 + Math.random() * 0.28) * width,
          y: (0.06 + Math.random() * 0.28) * height,
        };
      }
      if (r < 0.48) {
        // Helmet & upper back
        return {
          x: (0.38 + Math.random() * 0.26) * width,
          y: (0.26 + Math.random() * 0.24) * height,
        };
      }
      if (r < 0.78) {
        // Core torso & cycling jersey back
        return {
          x: (0.34 + Math.random() * 0.38) * width,
          y: (0.44 + Math.random() * 0.28) * height,
        };
      }
      // Lower legs & rear wheel / frame spray
      return {
        x: (0.26 + Math.random() * 0.48) * width,
        y: (0.68 + Math.random() * 0.24) * height,
      };
    };

    const createParticle = (
      prewarm = false,
      originX?: number,
      originY?: number,
      boost = 1
    ): Particle => {
      const anchor =
        originX !== undefined && originY !== undefined
          ? { x: originX, y: originY }
          : spawnAnchor();

      const ember = Math.random() < 0.24;
      const speed = (0.38 + Math.random() * 1.15) * boost;
      // Drift primarily right & slightly upward like slipstream wind peeling off the rider
      const angle = -0.58 + Math.random() * 0.92;
      const maxLife = 65 + Math.random() * 95;
      const life = prewarm ? Math.random() * maxLife : 0;

      return {
        x: anchor.x + (prewarm ? Math.cos(angle) * speed * life : 0),
        y: anchor.y + (prewarm ? Math.sin(angle) * speed * life : 0),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.14,
        size: ember ? 1.15 + Math.random() * 1.7 : 0.8 + Math.random() * 1.35,
        alpha: ember ? 0.85 + Math.random() * 0.15 : 0.55 + Math.random() * 0.4,
        life,
        maxLife,
        ember,
        phase: Math.random() * Math.PI * 2,
      };
    };

    let particles: Particle[] = [];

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

      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () => createParticle(true));
      }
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
      const nx = event.clientX - rect.left;
      const ny = event.clientY - rect.top;
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      // Spawn a few crisp wake sparks flying off under the cursor
      if (particles.length < targetCount + 28) {
        for (let i = 0; i < 2; i++) {
          particles.push(
            createParticle(
              false,
              nx + (Math.random() - 0.5) * 14,
              ny + (Math.random() - 0.5) * 14,
              1.65
            )
          );
        }
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -999;
      pointer.y = -999;
    };

    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible || !isDocumentVisible || !width || !height) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;

        // Subtle slipstream curl + acceleration as particles peel away
        p.vx += 0.008;
        p.vy += Math.sin(p.life * 0.055 + p.phase) * 0.012 - 0.004;

        // Interactive aerodynamic burst near pointer
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 7800) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 88) * 0.42;
            p.vx += (dx / dist) * force + Math.min(Math.max(pointer.vx * 0.02, -0.5), 0.5);
            p.vy += (dy / dist) * force + Math.min(Math.max(pointer.vy * 0.02, -0.5), 0.5);
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        const fadeIn = Math.min(progress * 5, 1);
        const fadeOut = Math.max(0, 1 - Math.pow(progress, 1.55));
        const currentAlpha = p.alpha * fadeIn * fadeOut;

        if (
          p.life >= p.maxLife ||
          p.x > width + 24 ||
          p.x < -24 ||
          p.y < -24 ||
          p.y > height + 24
        ) {
          if (particles.length > targetCount) {
            particles.splice(i, 1);
          } else {
            particles[i] = createParticle(false);
          }
          continue;
        }

        if (currentAlpha <= 0.01) continue;

        // Subtle kinetic streak tail on fast flying particles
        const speedSq = p.vx * p.vx + p.vy * p.vy;
        if (speedSq > 1.35) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 3.4, p.y - p.vy * 3.4);
          ctx.strokeStyle = p.ember
            ? `rgba(255, 68, 22, ${currentAlpha * 0.42})`
            : `rgba(245, 245, 243, ${currentAlpha * 0.28})`;
          ctx.lineWidth = Math.max(0.6, p.size * 0.55);
          ctx.stroke();
        }

        // Glow halo for orange sparks
        if (p.ember) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 53, 13, ${currentAlpha * 0.22})`;
          ctx.fill();
        }

        // Crisp core particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fillStyle = p.ember
          ? `rgba(255, 86, 36, ${currentAlpha})`
          : `rgba(245, 245, 243, ${currentAlpha})`;
        ctx.fill();
      }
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

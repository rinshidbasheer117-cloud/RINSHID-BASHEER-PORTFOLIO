import { useEffect, useRef } from 'react';
import { usePortfolioReducedMotion } from './MotionPrimitives';

interface CloudPuff {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speed: number;
  alpha: number;
  warm: boolean;
}

interface EmberSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

/**
 * Canopy-inspired atmospheric horizon scene for the portfolio footer:
 * A monumental dark geodesic dome emerging from rolling mist, lit from below
 * by a glowing vermilion-red horizon, distant nocturnal skyline silhouette,
 * and a dark foreground ridge—without any video/play UI controls.
 */
export function FooterHorizonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePortfolioReducedMotion();

  useEffect(() => {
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
    let pointerX = 0.5;
    let smoothPointerX = 0.5;

    const clouds: CloudPuff[] = Array.from({ length: 16 }, (_, i) => ({
      x: (i / 16) * 1.2 - 0.1,
      y: 0.7 + (i % 4) * 0.055 + Math.random() * 0.035,
      rx: 0.14 + Math.random() * 0.18,
      ry: 0.05 + Math.random() * 0.05,
      speed: (0.0028 + Math.random() * 0.0046) * (i % 2 === 0 ? 1 : -0.6),
      alpha: 0.22 + Math.random() * 0.24,
      warm: i % 3 === 0,
    }));

    const createEmber = (prewarm = false): EmberSpark => {
      const maxLife = 1.6 + Math.random() * 2.2;
      return {
        x: 0.24 + Math.random() * 0.52,
        y: 0.52 + Math.random() * 0.34,
        vx: (Math.random() - 0.5) * 0.018,
        vy: -(0.014 + Math.random() * 0.028),
        size: 0.9 + Math.random() * 1.6,
        alpha: 0.52 + Math.random() * 0.42,
        life: prewarm ? Math.random() * maxLife : 0,
        maxLife,
      };
    };

    const embers: EmberSpark[] = Array.from({ length: 38 }, () =>
      createEmber(true)
    );

    // Precompute deterministic skyline tower heights (Dubai-inspired silhouette)
    const buildings = Array.from({ length: 58 }, (_, i) => {
      const norm = i / 57;
      const isSpire = i === 18;
      const seed = Math.sin(i * 12.9898) * 43758.5453;
      const frac = seed - Math.floor(seed);
      return {
        x: norm,
        w: 0.011 + frac * 0.012,
        h: isSpire ? 0.14 : 0.02 + frac * 0.068,
        spire: isSpire,
        lit: frac > 0.55,
      };
    });

    // Precompute geodesic lattice dots on the dome surface
    const domePoints: { phi: number; theta: number; bright: boolean }[] = [];
    for (let ring = 1; ring <= 14; ring++) {
      const phi = (ring / 15) * (Math.PI * 0.52);
      const count = Math.max(10, Math.round(Math.sin(phi) * 52));
      for (let j = 0; j < count; j++) {
        const theta = (j / count) * Math.PI - Math.PI * 0.5;
        domePoints.push({
          phi,
          theta,
          bright: (ring + j) % 5 === 0,
        });
      }
    }

    const drawFrame = (time: number, dt: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, dt * 4.5);
      }

      const isNarrow = width < 640;
      const parallax = reducedMotion ? 0 : (smoothPointerX - 0.5) * 20;
      const domeCx = width * (isNarrow ? 0.5 : 0.47) + parallax * 0.55;
      const domeRadius = isNarrow
        ? Math.min(width * 0.62, height * 0.54)
        : Math.min(width * 0.42, height * 0.78);
      const domeCy = height * (isNarrow ? 0.91 : 0.89);

      // 1. Unified full-height nocturnal atmospheric backdrop behind integrated footer typography
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#07090D');
      skyGrad.addColorStop(0.28, '#0A0E15');
      skyGrad.addColorStop(0.62, '#0B0F17');
      skyGrad.addColorStop(1, '#050608');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Pulsing vermilion crimson atmospheric halo behind & around lower right of dome
      const pulse = reducedMotion ? 1 : 0.92 + 0.08 * Math.sin(time * 0.85);
      const glowX = domeCx + domeRadius * 0.34;
      const glowY = domeCy - domeRadius * 0.1;
      const mainGlow = ctx.createRadialGradient(
        glowX,
        glowY,
        domeRadius * 0.04,
        glowX,
        glowY,
        domeRadius * 0.98
      );
      mainGlow.addColorStop(0, `rgba(255, 53, 13, ${0.62 * pulse})`);
      mainGlow.addColorStop(0.32, `rgba(220, 32, 12, ${0.34 * pulse})`);
      mainGlow.addColorStop(0.68, `rgba(120, 14, 10, ${0.12 * pulse})`);
      mainGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = mainGlow;
      ctx.fillRect(0, 0, width, height);

      // Cool upper rim mist wash softly illuminating the dome crest behind footer navigation
      const rimMist = ctx.createRadialGradient(
        domeCx - domeRadius * 0.12,
        domeCy - domeRadius * 0.74,
        domeRadius * 0.05,
        domeCx,
        domeCy - domeRadius * 0.42,
        domeRadius * 1.25
      );
      rimMist.addColorStop(0, 'rgba(148, 175, 204, 0.24)');
      rimMist.addColorStop(0.55, 'rgba(72, 92, 114, 0.09)');
      rimMist.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rimMist;
      ctx.fillRect(0, 0, width, height);

      // 3. Monumental Obsidian Geodesic Dome
      ctx.save();
      ctx.beginPath();
      ctx.arc(domeCx, domeCy, domeRadius, Math.PI, Math.PI * 2);
      ctx.lineTo(domeCx + domeRadius, height);
      ctx.lineTo(domeCx - domeRadius, height);
      ctx.closePath();

      const domeFill = ctx.createRadialGradient(
        domeCx + domeRadius * 0.38,
        domeCy - domeRadius * 0.12,
        domeRadius * 0.08,
        domeCx - domeRadius * 0.18,
        domeCy - domeRadius * 0.55,
        domeRadius * 1.18
      );
      domeFill.addColorStop(0, '#2B0A07');
      domeFill.addColorStop(0.35, '#120D10');
      domeFill.addColorStop(0.75, '#090C11');
      domeFill.addColorStop(1, '#1A2430');
      ctx.fillStyle = domeFill;
      ctx.fill();

      // Clip interior geodesic lattice & glowing ember pores to dome silhouette
      ctx.clip();

      // Subtle geodesic latitude/longitude wireframe ribs
      ctx.strokeStyle = 'rgba(180, 205, 230, 0.07)';
      ctx.lineWidth = 0.85;
      for (let i = 1; i <= 7; i++) {
        const yOff = domeCy - (i / 8) * domeRadius * 0.96;
        const halfW = Math.sqrt(Math.max(0, domeRadius * domeRadius - (domeCy - yOff) ** 2));
        ctx.beginPath();
        ctx.ellipse(domeCx, yOff, halfW, halfW * 0.16, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Specular metallic facet nodes & crimson ember pores across the dome
      const spin = reducedMotion ? 0 : time * 0.045;
      for (let i = 0; i < domePoints.length; i++) {
        const pt = domePoints[i];
        const t = pt.theta + spin;
        if (Math.cos(t) < -0.15) continue;

        const px = domeCx + Math.sin(pt.phi) * Math.sin(t) * domeRadius * 0.985;
        const py = domeCy - Math.cos(pt.phi) * domeRadius * 0.985;

        const dxGlow = px - (domeCx + domeRadius * 0.32);
        const dyGlow = py - (domeCy - domeRadius * 0.08);
        const distGlow = Math.hypot(dxGlow, dyGlow) / domeRadius;
        const nearCrimson = Math.max(0, 1 - distGlow * 1.35);

        const topRim = Math.max(0, 1 - pt.phi / (Math.PI * 0.34));
        const dotSize = pt.bright ? 1.55 : 1.0;

        if (nearCrimson > 0.18) {
          ctx.fillStyle = `rgba(255, 76, 30, ${nearCrimson * 0.78 * pulse})`;
        } else if (topRim > 0.1) {
          ctx.fillStyle = `rgba(215, 230, 248, ${topRim * 0.42})`;
        } else {
          ctx.fillStyle = 'rgba(165, 185, 210, 0.12)';
        }

        ctx.beginPath();
        ctx.arc(px, py, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp metallic top rim highlight along dome crest
      ctx.beginPath();
      ctx.arc(domeCx, domeCy, domeRadius - 0.8, Math.PI * 1.06, Math.PI * 1.94);
      const rimGrad = ctx.createLinearGradient(
        domeCx - domeRadius,
        domeCy - domeRadius,
        domeCx + domeRadius,
        domeCy
      );
      rimGrad.addColorStop(0, 'rgba(190, 212, 235, 0.06)');
      rimGrad.addColorStop(0.45, 'rgba(225, 238, 252, 0.42)');
      rimGrad.addColorStop(0.85, 'rgba(255, 80, 36, 0.55)');
      rimGrad.addColorStop(1, 'rgba(255, 53, 13, 0.15)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Intense inner crimson core glow hugging bottom-right base of dome
      const innerGlow = ctx.createRadialGradient(
        domeCx + domeRadius * 0.34,
        domeCy - domeRadius * 0.02,
        4,
        domeCx + domeRadius * 0.25,
        domeCy - domeRadius * 0.04,
        domeRadius * 0.62
      );
      innerGlow.addColorStop(0, `rgba(255, 68, 22, ${0.82 * pulse})`);
      innerGlow.addColorStop(0.42, `rgba(255, 42, 12, ${0.34 * pulse})`);
      innerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = innerGlow;
      ctx.fillRect(domeCx - domeRadius, domeCy - domeRadius, domeRadius * 2, domeRadius * 1.4);
      ctx.restore();

      // 4. Rolling Atmospheric Mist & Cloud Bank wrapping the base of the dome
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        if (!reducedMotion && dt > 0) {
          c.x += c.speed * dt;
          if (c.x > 1.25) c.x = -0.25;
          if (c.x < -0.25) c.x = 1.25;
        }
        const cx = c.x * width + parallax * 0.85;
        const cy = c.y * height;
        const rx = c.rx * width;
        const ry = c.ry * height;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const cg = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
        if (c.warm) {
          cg.addColorStop(0, `rgba(210, 48, 20, ${c.alpha * 0.45 * pulse})`);
          cg.addColorStop(0.55, `rgba(34, 24, 28, ${c.alpha * 0.72})`);
          cg.addColorStop(1, 'rgba(8, 10, 14, 0)');
        } else {
          cg.addColorStop(0, `rgba(46, 56, 68, ${c.alpha * 0.75})`);
          cg.addColorStop(0.55, `rgba(18, 22, 28, ${c.alpha * 0.85})`);
          cg.addColorStop(1, 'rgba(6, 8, 12, 0)');
        }
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Distant Nocturnal City Skyline along the lower horizon
      const horizonY = height * 0.94;
      ctx.fillStyle = '#07090D';
      ctx.fillRect(0, horizonY - 4, width, height - horizonY + 4);

      for (let i = 0; i < buildings.length; i++) {
        const b = buildings[i];
        const bx = b.x * width + parallax * 0.25;
        const bw = Math.max(4, b.w * width);
        const bh = b.h * height;
        const by = horizonY - bh;

        if (b.spire) {
          // Subtle tapered Dubai spire silhouette
          ctx.fillStyle = '#0B0E14';
          ctx.beginPath();
          ctx.moveTo(bx + bw * 0.5, by - bh * 0.35);
          ctx.lineTo(bx + bw * 0.85, horizonY);
          ctx.lineTo(bx + bw * 0.15, horizonY);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = '#0A0C10';
          ctx.fillRect(bx, by, bw, bh + 12);
        }

        if (b.lit) {
          ctx.fillStyle = 'rgba(255, 196, 148, 0.22)';
          ctx.fillRect(bx + 2, by + 4, Math.max(1.5, bw * 0.24), 1.5);
          if (bh > 22) {
            ctx.fillStyle = 'rgba(255, 110, 68, 0.2)';
            ctx.fillRect(bx + bw * 0.45, by + 11, Math.max(1.5, bw * 0.24), 1.5);
          }
        }
      }

      // 6. Floating Crimson Horizon Embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        if (!reducedMotion && dt > 0) {
          e.life += dt;
          e.x += e.vx * dt;
          e.y += e.vy * dt;
          if (e.life >= e.maxLife || e.y < 0.14) {
            embers[i] = createEmber(false);
            continue;
          }
        }
        const prog = e.life / e.maxLife;
        const fade = Math.min(prog * 5, 1) * Math.max(0, 1 - prog);
        const a = e.alpha * fade;
        if (a <= 0.01) continue;

        const ex = e.x * width + parallax * 0.65;
        const ey = e.y * height;

        ctx.beginPath();
        ctx.arc(ex, ey, e.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 92, 42, ${a})`;
        ctx.fill();
      }

      // 7. Foreground Dark Right-Hand Ridge Silhouette with Crimson Rim Light & Lone Observer
      const ridgeStartX = width * 0.66;
      const ridgeGrad = ctx.createLinearGradient(ridgeStartX, height * 0.72, width, height);
      ridgeGrad.addColorStop(0, '#1D0907');
      ridgeGrad.addColorStop(0.28, '#090708');
      ridgeGrad.addColorStop(1, '#040405');

      ctx.beginPath();
      ctx.moveTo(ridgeStartX, height);
      ctx.quadraticCurveTo(width * 0.82, height * 0.81, width + 10, height * 0.72);
      ctx.lineTo(width + 10, height);
      ctx.closePath();
      ctx.fillStyle = ridgeGrad;
      ctx.fill();

      // Warm crimson rim edge along ridge crest
      ctx.beginPath();
      ctx.moveTo(ridgeStartX, height);
      ctx.quadraticCurveTo(width * 0.82, height * 0.81, width + 10, height * 0.72);
      ctx.strokeStyle = 'rgba(255, 68, 28, 0.34)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Tiny lone silhouetted observer standing on the foreground ridge
      const figX = width * 0.91;
      const figY = height * 0.755;
      ctx.fillStyle = '#050506';
      ctx.beginPath();
      ctx.arc(figX, figY - 12, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(figX - 1.6, figY - 9.5, 3.2, 9.5);
    };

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
      drawFrame(0, 0);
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
            { threshold: 0.02 }
          )
        : null;
    intersectionObserver?.observe(parent);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('orientationchange', resize, { passive: true });

    const onPointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (!rect.width) return;
      pointerX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    };
    parent.addEventListener('pointermove', onPointerMove, { passive: true });

    let time = 0;
    let lastNow = performance.now();
    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      if (reducedMotion || !isVisible || !isDocumentVisible) return;
      time += dt;
      drawFrame(time, dt);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('orientationchange', resize);
      parent.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../data/portfolio';
import { usePortfolioReducedMotion } from './MotionPrimitives';

export function TelemetryPreview() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<Array<{ x: number; y: number; r: number; vx: number; ember: boolean; alpha: number }>>([]);
  const [inMotion, setInMotion] = useState(true);
  const [sprintBoost, setSprintBoost] = useState(false);
  const [speed, setSpeed] = useState(38.4);
  const [cadence, setCadence] = useState(92);
  const [power, setPower] = useState(284);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const reducedMotion = usePortfolioReducedMotion();
  const canAnimate = !reducedMotion && inMotion && isDocumentVisible && isInView;
  const sprintBoostRef = useRef(sprintBoost);
  sprintBoostRef.current = sprintBoost;

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    const target = previewRef.current;
    if (!target) return;
    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(Boolean(entry?.isIntersecting));
    }, { threshold: 0.1 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isDocumentVisible || !isInView) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const width = (canvas.width = 640);
    const height = (canvas.height = 300);
    if (particlesRef.current.length === 0) {
      particlesRef.current = Array.from({ length: 68 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        vx: -(Math.random() * 2.2 + 0.6),
        ember: Math.random() > 0.78,
        alpha: Math.random() * 0.65 + 0.2,
      }));
    }

    const render = () => {
      const boosted = sprintBoostRef.current;
      ctx.clearRect(0, 0, width, height);
      for (const particle of particlesRef.current) {
        if (canAnimate) {
          particle.x += particle.vx * (boosted ? 2.8 : 1);
          if (particle.x < -8) {
            particle.x = width + 8;
            particle.y = Math.random() * height;
          }
        }
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = particle.ember
          ? `rgba(255, 53, 13, ${particle.alpha})`
          : `rgba(245, 245, 243, ${particle.alpha * 0.65})`;
        ctx.fill();

        if (boosted && canAnimate) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.x + particle.r * 9, particle.y);
          ctx.strokeStyle = particle.ember ? 'rgba(255, 53, 13, 0.35)' : 'rgba(255, 255, 255, 0.14)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      if (canAnimate) rafId = requestAnimationFrame(render);
    };

    render();
    return () => window.cancelAnimationFrame(rafId);
  }, [canAnimate, isDocumentVisible, isInView]);

  useEffect(() => {
    if (!canAnimate) return;
    const id = window.setInterval(() => {
      const targetSpeed = sprintBoost ? 47.6 : 38.2;
      const targetCadence = sprintBoost ? 104 : 91;
      const targetPower = sprintBoost ? 412 : 282;
      setSpeed(Number((targetSpeed + (Math.random() - 0.5) * 1.4).toFixed(1)));
      setCadence(Math.round(targetCadence + (Math.random() - 0.5) * 4));
      setPower(Math.round(targetPower + (Math.random() - 0.5) * 18));
    }, 650);
    return () => window.clearInterval(id);
  }, [canAnimate, sprintBoost]);

  const motionStatus = reducedMotion
    ? 'Reduced Motion'
    : !inMotion || !isDocumentVisible || !isInView
      ? 'Paused'
      : sprintBoost ? 'Sprint Effort' : 'Cruising Pace';

  return (
    <div ref={previewRef} className="rounded-xl overflow-hidden bg-[#0C0C0C] border border-white/10">
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={ASSETS.particleCyclist}
          alt="VeloPulse particle cyclist backdrop"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/35 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-between p-5">
          <div className="flex items-center justify-between text-xs font-hud uppercase tracking-[0.08em] text-[#D0D0CB]">
            <span>25.2048° N · 55.2708° E</span>
            <span>{motionStatus}</span>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
            <div>
              <div className="font-hud text-2xl sm:text-3xl font-bold tracking-[0.04em] text-white tabular-nums">
                {speed.toFixed(1)}
              </div>
              <div className="font-hud text-[11px] uppercase tracking-[0.08em] text-[#9A9A95] mt-0.5">
                KM/H SPEED
              </div>
            </div>
            <div>
              <div className="font-hud text-2xl sm:text-3xl font-bold tracking-[0.04em] text-white tabular-nums">
                {cadence}
              </div>
              <div className="font-hud text-[11px] uppercase tracking-[0.08em] text-[#9A9A95] mt-0.5">
                RPM CADENCE
              </div>
            </div>
            <div>
              <div className="font-hud text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[#FF350D] tabular-nums">
                {power}
              </div>
              <div className="font-hud text-[11px] uppercase tracking-[0.08em] text-[#9A9A95] mt-0.5">
                WATTS OUTPUT
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#151515] border-t border-white/10">
        <span className="text-xs text-[#A3A39E]">Interactive Ride Telemetry Preview</span>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => setInMotion((value) => !value)}
            disabled={reducedMotion}
            aria-pressed={!inMotion}
            aria-label={reducedMotion
              ? 'Telemetry movement is disabled by the reduced-motion preference'
              : inMotion ? 'Pause telemetry motion' : 'Resume telemetry motion'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/8 text-[#F5F5F3] hover:bg-white/14 transition-colors whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {inMotion ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {reducedMotion ? 'Reduced Motion' : inMotion ? 'Pause Motion' : 'Resume Motion'}
          </motion.button>
          <motion.button
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => setSprintBoost((value) => !value)}
            disabled={reducedMotion}
            aria-pressed={sprintBoost}
            aria-label={reducedMotion
              ? 'Boost Effort is unavailable while reduced motion is active'
              : sprintBoost ? 'Disable Boost Effort' : 'Boost Effort'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-70 ${
              sprintBoost
                ? 'bg-[#FF350D] text-[#111111]'
                : 'bg-white/8 text-[#F5F5F3] hover:bg-white/14'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            {sprintBoost ? 'Sprint Active' : 'Boost Effort'}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

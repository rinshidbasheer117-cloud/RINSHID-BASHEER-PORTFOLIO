import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS } from '../data/portfolio';

export function TelemetryPreview() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inMotion, setInMotion] = useState(true);
  const [sprintBoost, setSprintBoost] = useState(false);
  const [speed, setSpeed] = useState(38.4);
  const [cadence, setCadence] = useState(92);
  const [power, setPower] = useState(284);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const width = (canvas.width = 640);
    const height = (canvas.height = 300);

    const particles = Array.from({ length: 68 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.5,
      vx: -(Math.random() * 2.2 + 0.6),
      ember: Math.random() > 0.78,
      alpha: Math.random() * 0.65 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const mult = !inMotion ? 0.12 : sprintBoost ? 2.8 : 1.0;

      for (const p of particles) {
        p.x += p.vx * mult;
        if (p.x < -8) {
          p.x = width + 8;
          p.y = Math.random() * height;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.ember
          ? `rgba(255, 53, 13, ${p.alpha})`
          : `rgba(245, 245, 243, ${p.alpha * 0.65})`;
        ctx.fill();

        if (sprintBoost && inMotion) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.r * 9, p.y);
          ctx.strokeStyle = p.ember ? 'rgba(255, 53, 13, 0.35)' : 'rgba(255, 255, 255, 0.14)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [inMotion, sprintBoost]);

  useEffect(() => {
    if (!inMotion) return;
    const id = window.setInterval(() => {
      const targetSpeed = sprintBoost ? 47.6 : 38.2;
      const targetCadence = sprintBoost ? 104 : 91;
      const targetPower = sprintBoost ? 412 : 282;
      setSpeed(Number((targetSpeed + (Math.random() - 0.5) * 1.4).toFixed(1)));
      setCadence(Math.round(targetCadence + (Math.random() - 0.5) * 4));
      setPower(Math.round(targetPower + (Math.random() - 0.5) * 18));
    }, 650);
    return () => window.clearInterval(id);
  }, [inMotion, sprintBoost]);

  return (
    <div className="rounded-xl overflow-hidden bg-[#0C0C0C] border border-white/10">
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={ASSETS.particleCyclist}
          alt="VeloPulse particle cyclist backdrop"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/35 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-between p-5">
          <div className="flex items-center justify-between text-xs font-mono text-[#D0D0CB]">
            <span>25.2048° N · 55.2708° E</span>
            <span>{sprintBoost && inMotion ? 'Sprint Effort' : inMotion ? 'Cruising Pace' : 'Paused'}</span>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {speed.toFixed(1)}
              </div>
              <div className="text-xs text-[#9A9A95] mt-0.5">km/h speed</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {cadence}
              </div>
              <div className="text-xs text-[#9A9A95] mt-0.5">rpm cadence</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#FF350D] tabular-nums">
                {power}
              </div>
              <div className="text-xs text-[#9A9A95] mt-0.5">watts output</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#151515] border-t border-white/8">
        <span className="text-xs text-[#A3A39E]">Interactive Ride Telemetry Preview</span>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setInMotion((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/8 text-[#F5F5F3] hover:bg-white/14 transition-colors whitespace-nowrap shrink-0"
          >
            {inMotion ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {inMotion ? 'Pause Motion' : 'Resume Motion'}
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setInMotion(true);
              setSprintBoost((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              sprintBoost
                ? 'bg-[#FF350D] text-white'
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

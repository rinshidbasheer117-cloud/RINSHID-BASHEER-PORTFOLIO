import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Mail,
  MapPin,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, PROFILE, type PageId } from '../data/portfolio';
import { FooterHorizonCanvas } from './FooterHorizonCanvas';
import {
  MagneticAction,
  RollingText,
  usePortfolioReducedMotion,
} from './MotionPrimitives';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  showCta?: boolean;
}

const GITHUB_URL = 'https://github.com/rinshidbasheer117-cloud';

export function Footer({ onNavigate, showCta = true }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const reducedMotion = usePortfolioReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface-deep">
      {/* Unified Full-Width Collaboration Card — integrated copy + Dawn Fog Track photo inside sculpted bezel */}
      {showCta && (
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="rounded-[24px] bg-surface border border-line p-2 sm:p-2.5">
            <div className="relative isolate overflow-hidden rounded-[18px] bg-[#131820]">
              {/* True Photographic Morning Fog Continuation from desertMistWalk */}
              <img
                src={ASSETS.desertMistWalk}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 blur-[48px] saturate-115 opacity-90 select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0E15]/88 via-[#0A0E15]/64 to-[#0A0E15]/14 md:bg-gradient-to-r md:from-[#0A0E15]/90 md:via-[#0A0E15]/70 md:to-transparent"
              />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center">
                {/* Integrated Collaboration Copy */}
                <div className="md:col-span-7 p-6 sm:p-9 lg:p-12 md:pb-24 space-y-5">
                  <div className="font-hud text-xs font-medium uppercase tracking-[0.1em] text-[#FF5A36]">
                    Open for Collaborations · Dubai &amp; Remote
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold uppercase tracking-[0.015em] leading-[1.14] text-[#F9F7F3] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
                    Have a project, ride story, or interface worth building?
                  </h2>
                  <p className="text-sm sm:text-base text-white/78 leading-relaxed max-w-xl">
                    Reach out directly to collaborate on a web experience, cycling tool, or
                    visual direction study.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <MagneticAction strength={6}>
                      <motion.button
                        type="button"
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        onClick={() => onNavigate('contact')}
                        className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-accent-foreground text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <RollingText text="Start a Conversation" />
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </motion.button>
                    </MagneticAction>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] backdrop-blur-md border border-white/15 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <RollingText text={`Follow ${PROFILE.handle}`} />
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Full-Width Untouched Dawn Fog Track Portrait (1440×1800) */}
                <div className="md:col-span-5 relative flex items-end justify-center overflow-hidden">
                  <div
                    style={{ aspectRatio: '1440 / 1800' }}
                    className="relative w-full overflow-hidden"
                  >
                    <img
                      src={ASSETS.desertMistWalk}
                      alt="Rinshid walking road bicycle along fog-covered cycling track in the UAE"
                      loading="lazy"
                      className="discipline-blend-photo block w-full h-full object-cover object-center select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Sculpted Bottom-Left Corner Pocket */}
              <div className="pointer-events-none absolute bottom-0 left-0 z-20 bg-surface rounded-tr-[18px] pr-3 pt-2.5 pb-1 pl-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-full left-0"
                  style={{ transform: 'rotate(270deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-0 left-full"
                  style={{ transform: 'rotate(270deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-control border border-line font-hud text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary tabular-nums">
                  <span className="text-accent">25.20° N</span>
                  <span aria-hidden="true" className="text-faint hidden sm:inline">
                    ·
                  </span>
                  <span className="hidden sm:inline">DUBAI, UAE</span>
                </div>
              </div>

              {/* Sculpted Bottom-Right Corner Pocket (Safe over Lower-Right Asphalt) */}
              <div className="pointer-events-none absolute bottom-0 right-0 z-20 bg-surface rounded-tl-[18px] pl-3.5 pt-2.5 pb-1 pr-1.5 text-right">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-full right-0"
                  style={{ transform: 'rotate(180deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute w-4 h-4 bottom-0 right-full"
                  style={{ transform: 'rotate(180deg)' }}
                >
                  <path d="M0 0 H16 A16 16 0 0 0 0 16 Z" fill="var(--ui-surface)" />
                </svg>
                <div className="font-hud text-[10px] font-semibold uppercase tracking-[0.08em] text-accent leading-tight">
                  UAE Desert
                </div>
                <div className="font-subdisplay text-base sm:text-xl font-bold tracking-[-0.01em] leading-[1.06] text-primary">
                  Dawn Fog Track
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Unified Atmospheric Stage: Footer Typography + Navigation integrated directly over the Geodesic Dome Horizon */}
      <div className="relative isolate overflow-hidden border-t border-white/10 bg-[#07090D] min-h-[540px] sm:min-h-[560px] lg:min-h-[590px] flex flex-col justify-between">
        {/* Live Geodesic Dome + Crimson Mist + Dubai Skyline Canvas (pure ambient motion, no video controls) */}
        <FooterHorizonCanvas />

        {/* Subtle nocturnal readability gradient keeping every label crisp while letting the dome crest glow through */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07090D]/82 via-[#07090D]/28 to-transparent"
        />

        {/* Integrated Brand + 3-Column Navigation sitting directly inside the motion stage */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10">
            {/* Brand Column (Left) */}
            <div className="lg:col-span-5 space-y-5">
              <button
                type="button"
                onClick={() => onNavigate('overview')}
                className="inline-flex items-center gap-3 text-left group"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-white group-hover:border-[#FF350D] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="7.5" />
                    <path d="M7.5 16.5L16.5 7.5" strokeLinecap="round" className="text-[#FF350D]" stroke="currentColor" />
                  </svg>
                </span>
                <span className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.06em] text-white group-hover:text-[#FF8A6E] transition-colors">
                  {PROFILE.name}
                </span>
              </button>

              <p className="text-sm text-white/72 max-w-sm leading-relaxed">
                Creative builder, visual designer, and cyclist crafting kinetic web
                interfaces, cycling tools, and atmospheric visual studies in{' '}
                {PROFILE.location}.
              </p>

              {/* Monochrome Translucent Social & Utility Icon Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Instagram (${PROFILE.handle})`}
                  title={`Instagram (${PROFILE.handle})`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/[0.06] backdrop-blur-md text-white/80 hover:text-white hover:border-white/35 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub profile"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/[0.06] backdrop-blur-md text-white/80 hover:text-white hover:border-white/35 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  title={PROFILE.email}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/[0.06] backdrop-blur-md text-white/80 hover:text-white hover:border-white/35 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  title={copied ? 'Email copied' : 'Copy email address'}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-white/15 bg-white/[0.06] backdrop-blur-md text-xs font-mono text-white/80 hover:text-white hover:border-white/35 transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF8A6E]" />
                      <span className="text-[#FF8A6E]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Structured 3-Column Links (Right) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
              <div className="space-y-3.5">
                <div className="text-xs font-semibold text-white tracking-wide">
                  Portfolio
                </div>
                <ul className="space-y-2.5 text-sm">
                  {(
                    [
                      ['overview', 'Overview'],
                      ['work', 'Selected Work'],
                      ['visuals', 'Visual Archive'],
                      ['about', 'About & Story'],
                      ['contact', 'Get in Touch'],
                    ] as [PageId, string][]
                  ).map(([id, label]) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => onNavigate(id)}
                        className="group inline-flex items-center text-white/70 hover:text-white transition-colors"
                      >
                        <RollingText text={label} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3.5">
                <div className="text-xs font-semibold text-white tracking-wide">
                  Focus
                </div>
                <ul className="space-y-2.5 text-sm">
                  {[
                    { label: 'Kinetic Interfaces', page: 'work' as PageId },
                    { label: 'Cycling Systems', page: 'work' as PageId },
                    { label: 'Visual Direction', page: 'visuals' as PageId },
                    { label: 'ARC Industries', page: 'about' as PageId },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => onNavigate(item.page)}
                        className="group inline-flex items-center text-white/70 hover:text-white transition-colors"
                      >
                        <RollingText text={item.label} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1 space-y-3.5">
                <div className="text-xs font-semibold text-white tracking-wide">
                  Channels
                </div>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                    >
                      <span>Direct Email</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
                    </a>
                  </li>
                  <li className="pt-1 flex items-center gap-1.5 text-xs font-mono text-white/60">
                    <MapPin className="w-3.5 h-3.5 text-[#FF350D] shrink-0" />
                    <span>{PROFILE.coordinates}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Horizon Credit & Copyright Strip — anchored directly above the illuminated skyline inside the same canvas */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-6 sm:pb-8">
          <div className="pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/65">
            <span>Designed &amp; Built by {PROFILE.name}</span>
            <span>{PROFILE.name} ©2026. All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

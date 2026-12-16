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
import { ResilientImage } from './ResilientImage';
import {
  MagneticAction,
  ParallaxMedia,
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
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-8 sm:pb-12">
        {/* Fused Collaboration Band — unified inside the single closing footer instead of a separate stacked card */}
        {showCta && (
          <div className="pb-14 sm:pb-16 mb-14 sm:mb-16 border-b border-line grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-mono text-accent">
                Open for Collaborations · Dubai &amp; Remote
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold uppercase tracking-[0.015em] leading-[1.14] text-primary">
                Have a project, ride story, or interface worth building?
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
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
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-accent transition-colors whitespace-nowrap shrink-0"
                >
                  <RollingText text={`Follow ${PROFILE.handle}`} />
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="relative w-full aspect-[4/5] max-h-[380px] sm:max-h-[420px] rounded-2xl overflow-hidden border border-line bg-inset">
                <ParallaxMedia range={12} className="absolute inset-0 w-full h-full">
                  <ResilientImage
                    src={ASSETS.desertMistWalk}
                    alt="Rinshid walking road bicycle along fog-covered cycling track in the UAE"
                    objectPosition="center 22%"
                    className="w-full h-full object-cover"
                  />
                </ParallaxMedia>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-[11px] font-mono text-white/85">
                  <span>UAE Desert Track · Dawn Fog</span>
                  <span className="text-[#FF8A6E] shrink-0">25.20° N</span>
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        {/* Editorial Brand + Structured 3-Column Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column (Left) */}
          <div className="lg:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="inline-flex items-center gap-3 text-left group"
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-line-strong text-primary group-hover:border-accent transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="7.5" />
                  <path d="M7.5 16.5L16.5 7.5" strokeLinecap="round" className="text-accent" stroke="currentColor" />
                </svg>
              </span>
              <span className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.06em] text-primary group-hover:text-accent transition-colors">
                {PROFILE.name}
              </span>
            </button>

            <p className="text-sm text-muted max-w-sm leading-relaxed">
              Creative builder, visual designer, and cyclist crafting kinetic web
              interfaces, cycling tools, and atmospheric visual studies in{' '}
              {PROFILE.location}.
            </p>

            {/* Monochrome Social & Utility Icon Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram (${PROFILE.handle})`}
                title={`Instagram (${PROFILE.handle})`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line bg-surface/60 text-secondary hover:text-primary hover:border-line-strong transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line bg-surface/60 text-secondary hover:text-primary hover:border-line-strong transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                title={PROFILE.email}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line bg-surface/60 text-secondary hover:text-primary hover:border-line-strong transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Email copied' : 'Copy email address'}
                className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-line bg-surface/60 text-xs font-mono text-secondary hover:text-primary hover:border-line-strong transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-accent" />
                    <span className="text-accent">Copied</span>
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
              <div className="text-xs font-semibold text-primary tracking-wide">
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
                      className="group inline-flex items-center text-muted hover:text-primary transition-colors"
                    >
                      <RollingText text={label} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <div className="text-xs font-semibold text-primary tracking-wide">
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
                      className="group inline-flex items-center text-muted hover:text-primary transition-colors"
                    >
                      <RollingText text={item.label} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-3.5">
              <div className="text-xs font-semibold text-primary tracking-wide">
                Channels
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted hover:text-primary transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-subtle" />
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted hover:text-primary transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-subtle" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 text-muted hover:text-primary transition-colors"
                  >
                    <span>Direct Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-subtle" />
                  </a>
                </li>
                <li className="pt-1 flex items-center gap-1.5 text-xs font-mono text-subtle">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{PROFILE.coordinates}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Credit & Copyright Horizon Strip (sits cleanly above the dome crest) */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-subtle">
          <span>Designed &amp; Built by {PROFILE.name}</span>
          <span>{PROFILE.name} ©2026. All Rights Reserved</span>
        </div>
      </div>

      {/* Full-Bleed Atmospheric Geodesic Dome Horizon Panorama (no video/play controls) */}
      <div className="relative w-full h-[250px] sm:h-[330px] lg:h-[400px] -mt-6 sm:-mt-10 select-none overflow-hidden">
        <FooterHorizonCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-32 bg-gradient-to-b from-surface-deep via-surface-deep/55 to-transparent"
        />
      </div>
    </footer>
  );
}

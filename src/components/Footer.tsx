import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, type PageId } from '../data/portfolio';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);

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
    <footer className="border-t border-line bg-surface-deep">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-line">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-subdisplay text-3xl sm:text-4xl font-bold tracking-[-0.01em] leading-[1.06] text-primary max-w-md">
              Building sharper web craft and athletic visual stories.
            </h2>
            <p className="text-sm text-subtle max-w-md leading-relaxed">
              Independent creative builder based in {PROFILE.location}. Sharing prototypes,
              cycling captures, and design systems in public as I grow my practice.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-sm font-mono text-primary hover:text-accent transition-colors"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-subtle" />
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-medium text-subtle">Navigation</div>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['overview', 'Overview'],
                  ['work', 'Selected Work'],
                  ['visuals', 'Visual Archive'],
                  ['about', 'About & Principles'],
                  ['contact', 'Get in Touch'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-secondary hover:text-accent transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-medium text-subtle">Channels</div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-secondary hover:text-accent transition-colors"
                >
                  <span>Instagram ({PROFILE.handle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-secondary hover:text-accent transition-colors"
                >
                  <span>Direct Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="text-subtle font-mono text-xs pt-2">
                {PROFILE.coordinates}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-subtle">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <span>{PROFILE.location} · Built with restraint & motion</span>
        </div>
      </div>
    </footer>
  );
}

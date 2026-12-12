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
    <footer className="border-t border-white/[0.08] bg-[#0E0E0E]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F3] max-w-md">
              Building sharper web craft and athletic visual stories.
            </h2>
            <p className="text-sm text-[#9A9A95] max-w-md leading-relaxed">
              Independent creative builder based in {PROFILE.location}. Sharing prototypes,
              cycling captures, and design systems in public as I grow my practice.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-sm font-mono text-[#F5F5F3] hover:text-[#FF350D] transition-colors"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-[#FF350D]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#8A8A85]" />
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-medium text-[#7E7E79]">Navigation</div>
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
                    className="text-[#C7C7C2] hover:text-[#FF350D] transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-medium text-[#7E7E79]">Channels</div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C7C7C2] hover:text-[#FF350D] transition-colors"
                >
                  <span>Instagram ({PROFILE.handle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-[#C7C7C2] hover:text-[#FF350D] transition-colors"
                >
                  <span>Direct Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="text-[#8A8A85] font-mono text-xs pt-2">
                {PROFILE.coordinates}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7E7E79]">
          <span>© 2026 {PROFILE.name}. All rights reserved.</span>
          <span>{PROFILE.location} · Built with restraint & motion</span>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE, type PageId } from '../data/portfolio';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_SPRING,
  MOTION_STAGGER,
} from '../lib/motionTokens';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'work', label: 'Work' },
  { id: 'visuals', label: 'Visuals' },
  { id: 'about', label: 'About' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 h-14 sm:h-[60px] rounded-2xl transition-all duration-200 ${
            scrolled
              ? 'liquid-glass-nav'
              : 'bg-[#111111]/75 backdrop-blur-md border border-white/[0.06]'
          }`}
        >
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('overview')}
            className="font-display text-base sm:text-[17px] font-semibold tracking-tight text-[#F5F5F3] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#F5F5F3]' : 'text-[#9A9A95] hover:text-[#F5F5F3]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={MOTION_SPRING.tactile}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF350D] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                activePage === 'contact'
                  ? 'bg-[#F5F5F3] text-[#111111]'
                  : 'bg-[#FF350D] text-white hover:bg-[#E62E09]'
              }`}
            >
              Get in Touch
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#F5F5F3] hover:bg-white/8 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: MOTION_DURATION.md, ease: MOTION_EASE.expoOut },
            }}
            exit={{
              opacity: 0,
              transition: { duration: MOTION_DURATION.sm, ease: MOTION_EASE.exit },
            }}
            className="fixed inset-0 z-30 bg-[#0D0D0D]/95 backdrop-blur-xl md:hidden flex flex-col justify-between pt-24 pb-10 px-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/8">
              {[...NAV_LINKS, { id: 'contact' as PageId, label: 'Get in Touch' }].map(
                (item, idx) => {
                  const isActive = activePage === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          delay: idx * MOTION_STAGGER.tight,
                          duration: MOTION_DURATION.lg,
                          ease: MOTION_EASE.expoOut,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        transition: {
                          duration: MOTION_DURATION.sm,
                          ease: MOTION_EASE.exit,
                        },
                      }}
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className="flex items-center justify-between py-5 text-left"
                    >
                      <span
                        className={`font-display text-3xl font-semibold tracking-tight ${
                          isActive ? 'text-[#FF350D]' : 'text-[#F5F5F3]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[#7E7E79]">
                        0{idx + 1}
                      </span>
                    </motion.button>
                  );
                }
              )}
            </nav>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-2 text-xs text-[#9A9A95]">
              <span>{PROFILE.location}</span>
              <span className="font-mono text-[#D5D5D0]">{PROFILE.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

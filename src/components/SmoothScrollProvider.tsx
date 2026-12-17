import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: (immediate = false) => {
    window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Fluid inertia scroll controller backed by Lenis:
 * - Silky 60/120fps wheel & trackpad glide
 * - Automatically yields to native touch momentum on mobile
 * - Pauses automatically when a modal or drawer locks body scroll
 * - Disables completely when reduced motion is active
 */
export function SmoothScrollProvider({
  reducedMotion,
  children,
}: {
  reducedMotion: boolean;
  children: ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      return;
    }

    const lenis = new Lenis({
      lerp: 0.088,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      autoRaf: true,
      anchors: true,
    });
    lenisRef.current = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    // Sync Lenis pause/resume with modal & drawer body scroll locks
    const syncScrollLock = () => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style'],
    });
    syncScrollLock();

    return () => {
      observer.disconnect();
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, [reducedMotion]);

  const scrollToTop = useCallback(
    (immediate = false) => {
      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(0, { immediate });
      } else {
        window.scrollTo({
          top: 0,
          behavior: immediate || reducedMotion ? 'instant' : 'smooth',
        });
      }
    },
    [reducedMotion],
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

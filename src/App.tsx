import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  MotionConfig,
} from 'motion/react';
import {
  WORKFLOW_BUILDER_PROJECT,
  type PageId,
  type ProjectItem,
} from './data/portfolio';
import { usePortfolioProjects } from './hooks/usePortfolioProjects';
import {
  getNavigationDirection,
  MOTION_DURATION,
  MOTION_EASE,
} from './lib/motionTokens';
import { Navbar } from './components/Navbar';
import { LoadingScreen } from './components/LoadingScreen';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { OverviewPage } from './pages/OverviewPage';
import { WorkPage } from './pages/WorkPage';
import { VisualsPage } from './pages/VisualsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import {
  MotionPreferenceProvider,
  ScrollProgressRail,
} from './components/MotionPrimitives';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from './components/SmoothScrollProvider';

type Theme = 'dark' | 'light';
type MotionPreference = 'system' | 'reduce';

const VALID_PAGES: PageId[] = ['overview', 'work', 'visuals', 'about', 'contact'];

interface PortfolioShellProps {
  motionPreference: MotionPreference;
  systemReducedMotion: boolean;
  onMotionPreferenceChange: (preference: MotionPreference) => void;
}

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'overview';
  const raw = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'overview';
}

const pageVariants = {
  initial: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * 18,
    y: 12,
    scale: 0.994,
  }),
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: MOTION_DURATION.lg,
      ease: MOTION_EASE.expoOut,
    },
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * -12,
    y: -6,
    scale: 0.996,
    transition: {
      duration: MOTION_DURATION.md,
      ease: MOTION_EASE.exit,
    },
  }),
};

function PortfolioShell({
  motionPreference,
  systemReducedMotion,
  onMotionPreferenceChange,
}: PortfolioShellProps) {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [theme, setTheme] = useState<Theme>('dark');
  const reducedMotion = motionPreference === 'reduce' || systemReducedMotion;
  const [isLoading, setIsLoading] = useState(true);
  const { scrollToTop } = useSmoothScroll();
  const { projects, lastScannedAt, isScanning, scanNow } = usePortfolioProjects();

  const workProjects = useMemo(() => {
    const curatedProjects = projects.filter((item) => item.source !== 'github');
    const githubProjects = projects.filter((item) => item.source === 'github');
    const insertAt = Math.min(2, curatedProjects.length);
    const orderedProjects = [
      ...curatedProjects.slice(0, insertAt),
      WORKFLOW_BUILDER_PROJECT,
      ...curatedProjects.slice(insertAt),
      ...githubProjects,
    ];

    return orderedProjects.map((item, index) => ({
      ...item,
      index: String(index + 1).padStart(2, '0'),
    }));
  }, [projects]);
  const modalProjects = activePage === 'work' ? workProjects : projects;
  const selectedProject =
    selectedProjectId
      ? modalProjects.find((project) => project.id === selectedProjectId) ?? null
      : null;

  const handleSelectProject = useCallback((project: ProjectItem | null) => {
    setSelectedProjectId(project ? project.id : null);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion = reducedMotion ? 'reduce' : 'full';
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'light' ? '#f4f1ec' : '#111111',
    );
  }, [theme, motionPreference, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setIsLoading(false);
      return;
    }
    const timeout = window.setTimeout(() => setIsLoading(false), 850);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion]);

  const navigate = useCallback((nextPage: PageId) => {
    setActivePage((prevPage) => {
      if (prevPage === nextPage) {
        scrollToTop(reducedMotion);
        return prevPage;
      }
      setNavDirection(getNavigationDirection(prevPage, nextPage));
      if (window.location.hash !== `#${nextPage}`) {
        window.history.pushState(null, '', `#${nextPage}`);
      }
      setTransitionKey((k) => k + 1);
      scrollToTop(true);
      return nextPage;
    });
  }, [reducedMotion, scrollToTop]);

  useEffect(() => {
    const onHashChange = () => {
      const target = getPageFromHash();
      setActivePage((prev) => {
        setNavDirection(getNavigationDirection(prev, target));
        return target;
      });
      setTransitionKey((k) => k + 1);
      scrollToTop(true);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToTop]);

  return (
    <LayoutGroup id="portfolio-shell">
      <div aria-busy={isLoading} className="min-h-screen bg-canvas text-primary flex flex-col">
        <AnimatePresence>
          {isLoading && (
            <LoadingScreen key="portfolio-loader" reducedMotion={reducedMotion} />
          )}
        </AnimatePresence>

        <ScrollProgressRail />

        {/* Directional signal handoff: a short accent wipe marks page continuity. */}
        <AnimatePresence>
          {!reducedMotion && transitionKey > 0 && (
            <motion.div
              key={`handoff-bar-${transitionKey}`}
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: [1, 1, 0] }}
              transition={{
                duration: MOTION_DURATION.xl,
                ease: MOTION_EASE.expoOut,
                times: [0, 0.72, 1],
              }}
              style={{ transformOrigin: navDirection === 1 ? 'left center' : 'right center' }}
              className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-50 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!reducedMotion && transitionKey > 0 && (
            <motion.div
              key={`handoff-veil-${transitionKey}`}
              initial={{ scaleY: 0, opacity: 0.28 }}
              animate={{ scaleY: [0, 1, 0], opacity: [0.25, 0.18, 0] }}
              transition={{ duration: MOTION_DURATION.lg, ease: MOTION_EASE.expoOut }}
              style={{ transformOrigin: navDirection === 1 ? 'top center' : 'bottom center' }}
              className="fixed inset-0 bg-inset z-30 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <Navbar
          activePage={activePage}
          onNavigate={navigate}
          theme={theme}
          onThemeChange={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
          motionPreference={motionPreference}
          onMotionPreferenceChange={onMotionPreferenceChange}
          systemReducedMotion={systemReducedMotion}
        />

        <main className="flex-1 overflow-x-clip">
          <AnimatePresence mode="wait" custom={navDirection}>
            <motion.div
              key={activePage}
              custom={navDirection}
              variants={reducedMotion ? undefined : pageVariants}
              initial={reducedMotion ? false : 'initial'}
              animate={reducedMotion ? undefined : 'animate'}
              exit={reducedMotion ? undefined : 'exit'}
            >
              {activePage === 'overview' && (
                <OverviewPage
                  projects={projects}
                  onNavigate={navigate}
                  onSelectProject={handleSelectProject}
                />
              )}
              {activePage === 'work' && (
                <WorkPage
                  projects={workProjects}
                  lastScannedAt={lastScannedAt}
                  isScanning={isScanning}
                  onScanNow={scanNow}
                  onSelectProject={handleSelectProject}
                />
              )}
              {activePage === 'visuals' && <VisualsPage />}
              {activePage === 'about' && <AboutPage onNavigate={navigate} />}
              {activePage === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} showCta={activePage !== 'contact'} />

        <ProjectModal
          project={selectedProject}
          projects={modalProjects}
          onClose={() => setSelectedProjectId(null)}
          onSelectProject={handleSelectProject}
        />
      </div>
    </LayoutGroup>
  );
}

export default function App() {
  const [motionPreference, setMotionPreference] = useState<MotionPreference>('system');
  const [systemReducedMotion, setSystemReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const shouldReduceMotion = motionPreference === 'reduce' || systemReducedMotion;
  return (
    <MotionPreferenceProvider reducedMotion={shouldReduceMotion}>
      <MotionConfig reducedMotion={shouldReduceMotion ? 'always' : 'never'}>
        <SmoothScrollProvider reducedMotion={shouldReduceMotion}>
          <PortfolioShell
            motionPreference={motionPreference}
            systemReducedMotion={systemReducedMotion}
            onMotionPreferenceChange={setMotionPreference}
          />
        </SmoothScrollProvider>
      </MotionConfig>
    </MotionPreferenceProvider>
  );
}

import { useCallback, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from 'motion/react';
import type { PageId, ProjectItem } from './data/portfolio';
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

const VALID_PAGES: PageId[] = ['overview', 'work', 'visuals', 'about', 'contact'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'overview';
  const raw = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'overview';
}

const pageVariants = {
  initial: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * 24,
    y: 10,
  }),
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: MOTION_DURATION.lg,
      ease: MOTION_EASE.expoOut,
    },
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * -18,
    y: -6,
    transition: {
      duration: MOTION_DURATION.md,
      ease: MOTION_EASE.exit,
    },
  }),
};

function PortfolioShell() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const prefersReduced = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      setIsLoading(false);
      return;
    }
    const timeout = window.setTimeout(() => setIsLoading(false), 850);
    return () => window.clearTimeout(timeout);
  }, [prefersReduced]);

  const navigate = useCallback((nextPage: PageId) => {
    setActivePage((prevPage) => {
      if (prevPage === nextPage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return prevPage;
      }
      setNavDirection(getNavigationDirection(prevPage, nextPage));
      if (window.location.hash !== `#${nextPage}`) {
        window.history.pushState(null, '', `#${nextPage}`);
      }
      setTransitionKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return nextPage;
    });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const target = getPageFromHash();
      setActivePage((prev) => {
        setNavDirection(getNavigationDirection(prev, target));
        return target;
      });
      setTransitionKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div aria-busy={isLoading} className="min-h-screen bg-[#111111] text-[#F5F5F3] flex flex-col">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen key="portfolio-loader" reducedMotion={Boolean(prefersReduced)} />
        )}
      </AnimatePresence>

      {/* Directional handoff signal wipe strictly during page transitions (non-blocking) */}
      <AnimatePresence>
        {!prefersReduced && transitionKey > 0 && (
          <motion.div
            key={`handoff-bar-${transitionKey}`}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: [1, 1, 0] }}
            transition={{
              duration: MOTION_DURATION.xl,
              ease: MOTION_EASE.expoOut,
              times: [0, 0.72, 1],
            }}
            style={{
              transformOrigin: navDirection === 1 ? 'left center' : 'right center',
            }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF350D] z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Brief subtle directional curtain veil at transition handoff */}
      <AnimatePresence>
        {!prefersReduced && transitionKey > 0 && (
          <motion.div
            key={`handoff-veil-${transitionKey}`}
            initial={{ scaleY: 0, opacity: 0.4 }}
            animate={{ scaleY: [0, 1, 0], opacity: [0.35, 0.25, 0] }}
            transition={{
              duration: MOTION_DURATION.lg,
              ease: MOTION_EASE.expoOut,
            }}
            style={{
              transformOrigin: navDirection === 1 ? 'top center' : 'bottom center',
            }}
            className="fixed inset-0 bg-[#0A0A0A] z-30 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" custom={navDirection}>
          <motion.div
            key={activePage}
            custom={navDirection}
            variants={prefersReduced ? undefined : pageVariants}
            initial={prefersReduced ? false : 'initial'}
            animate={prefersReduced ? undefined : 'animate'}
            exit={prefersReduced ? undefined : 'exit'}
          >
            {activePage === 'overview' && (
              <OverviewPage
                onNavigate={navigate}
                onSelectProject={setSelectedProject}
              />
            )}
            {activePage === 'work' && (
              <WorkPage onSelectProject={setSelectedProject} />
            )}
            {activePage === 'visuals' && <VisualsPage />}
            {activePage === 'about' && <AboutPage onNavigate={navigate} />}
            {activePage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioShell />
    </MotionConfig>
  );
}

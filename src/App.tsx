import React, { useCallback, useEffect, useState } from 'react';
import { BotanicalCornerLeft, BotanicalCornerRight } from './components/BotanicalAccents';
import { EndScreen } from './components/EndScreen';
import { GameStage } from './components/GameStage';
import { HandbookBookModal } from './components/HandbookBookModal';
import { HandbookPdfModal } from './components/HandbookPdfModal';
import { NotebookModal } from './components/NotebookModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AboutPage } from './components/pages/AboutPage';
import { FeedbackPage } from './components/pages/FeedbackPage';
import { HandbookPage } from './components/pages/HandbookPage';
import { HomePage } from './components/pages/HomePage';
import { JourneyPage } from './components/pages/JourneyPage';
import { RegistrationPage } from './components/pages/RegistrationPage';
import { SCENARIOS } from './data/scenarios';
import { ChoiceOption, SavedProgress } from './types/game';
import {
  RouteState,
  SITE_NAV_ITEMS,
  SitePage,
  parseHashRoute,
  routeToHash,
} from './types/navigation';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/scoring';
import { soundEngine } from './utils/sound';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined'
      ? parseHashRoute(window.location.hash)
      : { mode: 'site', page: 'home' }
  );
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [handbookOpen, setHandbookOpen] = useState(false);
  const [handbookPdfOpen, setHandbookPdfOpen] = useState(false);
  const [handbookPdfPage, setHandbookPdfPage] = useState(1);

  const openPdfViewer = (initialPage = 1) => {
    soundEngine.playTap();
    setHandbookPdfPage(initialPage);
    setHandbookPdfOpen(true);
  };

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    saveProgress(progress);
  }, [progress]);

  const scrollToSection = useCallback((page: SitePage, smooth = true) => {
    if (typeof document === 'undefined') return;
    const item = SITE_NAV_ITEMS.find((n) => n.id === page);
    if (!item) return;
    const el = document.getElementById(item.sectionId);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      if (next.mode === 'site') {
        requestAnimationFrame(() => scrollToSection(next.page, true));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToSection]);

  // Scroll-spy for single scroll-down homepage
  useEffect(() => {
    if (route.mode !== 'site' || typeof window === 'undefined') return;
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionEntries = SITE_NAV_ITEMS.map((item) => ({
      id: item.id,
      el: document.getElementById(item.sectionId),
    })).filter((item): item is { id: SitePage; el: HTMLElement } => Boolean(item.el));

    if (sectionEntries.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const matched = sectionEntries.find((s) => s.el === visible[0].target);
          if (matched) {
            setRoute((prev) =>
              prev.mode === 'site' && prev.page !== matched.id
                ? { ...prev, page: matched.id }
                : prev
            );
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.45, 0.75],
      }
    );

    for (const s of sectionEntries) {
      observer.observe(s.el);
    }

    return () => observer.disconnect();
  }, [route.mode]);

  const navigateToRoute = (nextRoute: RouteState) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      const nextHash = routeToHash(nextRoute);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    }
  };

  const handleNavigatePage = (page: SitePage) => {
    soundEngine.playTap();
    navigateToRoute({ mode: 'site', page });
    requestAnimationFrame(() => scrollToSection(page, true));
  };

  const handleStartNew = () => {
    soundEngine.playTap();
    clearProgress();
    setProgress({
      ...DEFAULT_PROGRESS,
      soundEnabled: progress.soundEnabled,
    });
    navigateToRoute({ mode: 'play', page: 'journey' });
  };

  const handleStartDay = (dayNumber: number) => {
    soundEngine.playTap();
    const startIndex = SCENARIOS.findIndex((s) => s.day === dayNumber);
    setProgress((prev) => ({
      ...prev,
      currentScenarioIndex: startIndex >= 0 ? startIndex : 0,
    }));
    navigateToRoute({ mode: 'play', page: 'journey' });
  };

  const handleBackToJourney = () => {
    soundEngine.playTap();
    navigateToRoute({ mode: 'site', page: 'journey' });
    requestAnimationFrame(() => scrollToSection('journey', false));
  };

  const handleRecordFirstAttempt = (scenarioId: string, choice: ChoiceOption) => {
    setProgress((prev) => {
      if (typeof prev.firstAttemptPoints[scenarioId] === 'number') {
        return prev; // Lock first-attempt score per FINAL PITCH rule
      }
      return {
        ...prev,
        firstAttemptPoints: {
          ...prev.firstAttemptPoints,
          [scenarioId]: choice.points,
        },
        firstAttemptChoices: {
          ...prev.firstAttemptChoices,
          [scenarioId]: choice.id,
        },
      };
    });
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedScenarioIds: prev.completedScenarioIds.includes(scenarioId)
        ? prev.completedScenarioIds
        : [...prev.completedScenarioIds, scenarioId],
      unlockedKnowledgeIds: prev.unlockedKnowledgeIds.includes(scenarioId)
        ? prev.unlockedKnowledgeIds
        : [...prev.unlockedKnowledgeIds, scenarioId],
    }));
  };

  const handleAdvanceScenario = (nextIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      currentScenarioIndex: nextIndex,
    }));
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playTap();
      return { ...prev, soundEnabled: next };
    });
  };

  const handleBackHome = () => {
    soundEngine.playTap();
    navigateToRoute({ mode: 'site', page: 'home' });
    requestAnimationFrame(() => scrollToSection('home', false));
  };

  return (
    <>
      {route.mode === 'site' && (
        <div className="site-shell">
          <SiteHeader
            activePage={route.page}
            onNavigate={handleNavigatePage}
            onStartJourney={handleStartNew}
          />

          <main className="site-scroll-main">
            <div className="site-hero-band">
              <div className="site-container">
                <HomePage onNavigate={handleNavigatePage} />
              </div>
              <BotanicalCornerLeft />
              <BotanicalCornerRight />
            </div>

            <div className="site-band-warm">
              <div className="site-container">
                <AboutPage onNavigate={handleNavigatePage} />
              </div>
            </div>

            <div className="site-band-cream">
              <div className="site-container">
                <JourneyPage
                  completedScenarioIds={progress.completedScenarioIds}
                  onStartDay={handleStartDay}
                  onStartDayOne={() => handleStartDay(1)}
                />
              </div>
            </div>

            <div className="site-band-warm">
              <div className="site-container">
                <HandbookPage
                  onOpenPdfViewer={openPdfViewer}
                  onOpenInteractiveBook={() => {
                    soundEngine.playTap();
                    setHandbookOpen(true);
                  }}
                />
              </div>
            </div>

            <div className="site-band-cream">
              <div className="site-container">
                <FeedbackPage />
              </div>
            </div>

            <div className="site-band-warm site-band-last">
              <div className="site-container">
                <RegistrationPage />
              </div>
              <BotanicalCornerLeft />
              <BotanicalCornerRight />
            </div>
          </main>

          <SiteFooter
            onNavigate={handleNavigatePage}
            onOpenPdfViewer={() => openPdfViewer(1)}
            onOpenInteractiveBook={() => {
              soundEngine.playTap();
              setHandbookOpen(true);
            }}
          />
        </div>
      )}

      {route.mode === 'play' && (
        <GameStage
          scenarioIndex={progress.currentScenarioIndex}
          progress={progress}
          onRecordFirstAttempt={handleRecordFirstAttempt}
          onCompleteScenario={handleCompleteScenario}
          onAdvanceScenario={handleAdvanceScenario}
          onFinishGame={() => navigateToRoute({ mode: 'end', page: 'journey' })}
          onBackHome={handleBackHome}
          onBackToJourney={handleBackToJourney}
          onOpenNotebook={() => setNotebookOpen(true)}
          onToggleSound={handleToggleSound}
        />
      )}

      {route.mode === 'end' && (
        <EndScreen
          progress={progress}
          onReplay={handleStartNew}
          onBackHome={handleBackHome}
          onOpenNotebook={() => setNotebookOpen(true)}
        />
      )}

      <NotebookModal
        isOpen={notebookOpen}
        unlockedIds={progress.unlockedKnowledgeIds}
        onClose={() => setNotebookOpen(false)}
      />

      <HandbookBookModal
        isOpen={handbookOpen}
        onClose={() => setHandbookOpen(false)}
      />

      <HandbookPdfModal
        isOpen={handbookPdfOpen}
        initialPage={handbookPdfPage}
        onClose={() => setHandbookPdfOpen(false)}
      />
    </>
  );
};

export default App;

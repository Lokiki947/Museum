import { Component, Suspense, lazy, useRef, type ReactNode } from 'react';
import { WAYPOINTS } from './data/waypoints';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { useScrollWalkthrough } from './hooks/useScrollWalkthrough';
import { useMuseumStore } from './store/useMuseumStore';
import { safeSetHash } from './utils/urlHash';
import { CaptionPanel } from './components/CaptionPanel';
import { IntroOverlay } from './components/IntroOverlay';
import { LoadingScreen } from './components/LoadingScreen';
import { MobileMenu } from './components/MobileMenu';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { TopMenuBar } from './components/TopMenuBar';
import { UtilityBar } from './components/UtilityBar';
import { Accessible2DView } from './components/fallback/Accessible2DView';
import { ExhibitionsModal } from './components/overlays/ExhibitionsModal';
import { GalleryGridModal } from './components/overlays/GalleryGridModal';
import { CreditsModal, ShortcutsModal } from './components/overlays/InfoModals';
import { TicketsModal } from './components/overlays/TicketsModal';
import { VisitModal } from './components/overlays/VisitModal';

const MuseumCanvas = lazy(() => import('./scene/MuseumCanvas'));

class SceneErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export default function App() {
  const spacerRef = useRef<HTMLDivElement>(null);

  useDeviceCapabilities();
  useScrollWalkthrough(spacerRef);
  useKeyboardNavigation();

  const viewMode = useMuseumStore((s) => s.viewMode);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const announcement = useMuseumStore((s) => s.announcement);
  const reducedMotionFlash = useMuseumStore((s) => s.reducedMotionFlash);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const closeModal = () => {
    setActiveModal(null);
    if (
      ['#gallery', '#exhibitions', '#visit', '#tickets'].includes(
        window.location.hash.toLowerCase(),
      )
    ) {
      safeSetHash('#home', true);
    }
  };

  const skipToWorks = () => {
    if (viewMode === '2d') {
      document.getElementById('exhibition-stage')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const wp = WAYPOINTS.find((w) => w.id === 'painting-1');
    if (wp) jumpToScroll(wp.targetScroll, wp.hash);
  };

  return (
    <>
      {/* Accessible Skip Links (First focusable elements) */}
      <div className="skip-links">
        <a
          href="#painting-1"
          className="skip-link"
          onClick={(e) => {
            e.preventDefault();
            skipToWorks();
          }}
        >
          Skip to exhibition works
        </a>
        <button
          type="button"
          className="skip-link"
          onClick={() => setViewMode(viewMode === '3d' ? '2d' : '3d')}
        >
          {viewMode === '3d' ? 'Switch to 2D accessible view' : 'Return to 3D walkthrough'}
        </button>
      </div>

      {/* Screen-reader live region announcing active room/painting */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <TopMenuBar />
      <MobileMenu />

      {viewMode === '3d' ? (
        <>
          <LoadingScreen />
          <SceneErrorBoundary onError={() => setViewMode('2d')}>
            <Suspense fallback={null}>
              <MuseumCanvas />
            </Suspense>
          </SceneErrorBoundary>

          {/* Reduced-motion discrete waypoint crossfade veil */}
          <div
            className={`reduced-motion-veil ${reducedMotionFlash ? 'reduced-motion-veil--active' : ''}`}
            aria-hidden="true"
          />

          <IntroOverlay />
          <CaptionPanel />
          <ScrollProgressRail />
          <UtilityBar />

          {/* 900vh virtual scroll track driving GSAP ScrollTrigger + Lenis */}
          <div
            ref={spacerRef}
            className="museum-scroll-spacer"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <Accessible2DView />
          <UtilityBar />
        </>
      )}

      {/* Active Overlays (Dark for Gallery/Exhibitions/Info; Light for Visit/Tickets) */}
      {activeModal === 'gallery' && <GalleryGridModal onClose={closeModal} />}
      {activeModal === 'exhibitions' && <ExhibitionsModal onClose={closeModal} />}
      {activeModal === 'visit' && <VisitModal onClose={closeModal} />}
      {activeModal === 'tickets' && <TicketsModal onClose={closeModal} />}
      {activeModal === 'shortcuts' && <ShortcutsModal onClose={closeModal} />}
      {activeModal === 'credits' && <CreditsModal onClose={closeModal} />}
    </>
  );
}

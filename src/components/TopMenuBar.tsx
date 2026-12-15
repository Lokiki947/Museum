import { MUSEUM_INFO } from '../data/museum';
import { useMuseumStore, type OverlayModal } from '../store/useMuseumStore';
import { Button } from './Button';
import { Icon } from './Icons';
import { safeSetHash } from '../utils/urlHash';

export function TopMenuBar() {
  const activeModal = useMuseumStore((s) => s.activeModal);
  const activeWaypoint = useMuseumStore((s) => s.activeWaypoint);
  const navScrolled = useMuseumStore((s) => s.navScrolled);
  const viewMode = useMuseumStore((s) => s.viewMode);
  const webglSupported = useMuseumStore((s) => s.webglSupported);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);
  const setMobileMenuOpen = useMuseumStore((s) => s.setMobileMenuOpen);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const openModal = (modal: Exclude<OverlayModal, null>, hash: string) => {
    setActiveModal(modal);
    safeSetHash(hash);
  };

  const goHome = () => {
    setActiveModal(null);
    if (viewMode === '2d') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      safeSetHash('#home');
      return;
    }
    jumpToScroll(0, '#home');
  };

  const isHomeActive = activeModal === null && activeWaypoint === 'home';
  const isGalleryActive =
    activeModal === 'gallery' ||
    (activeModal === null && activeWaypoint.startsWith('painting-'));

  // Crisp Light Mode header in 2D, modals, and inside the bright gallery hall;
  // Translucent Dusk mode ONLY while floating over the dark twilight exterior plaza at scroll 0.
  const isDuskOverlay = viewMode === '3d' && activeModal === null && !navScrolled && activeWaypoint === 'home';

  return (
    <header
      className={`top-bar ${isDuskOverlay ? 'top-bar--dusk' : 'top-bar--light'}`}
      data-theme={isDuskOverlay ? 'dark' : 'light'}
    >
      <div className="top-bar__inner">
        <a
          href="#home"
          className="top-bar__brand"
          onClick={(e) => {
            e.preventDefault();
            goHome();
          }}
        >
          <span className="top-bar__brand-mark" aria-hidden="true" />
          <span>{MUSEUM_INFO.name}</span>
        </a>

        <nav className="top-bar__nav" aria-label="Primary museum navigation">
          <button
            type="button"
            className={`top-bar__link type-ui ${isHomeActive ? 'top-bar__link--active' : ''}`}
            aria-current={isHomeActive ? 'page' : undefined}
            onClick={goHome}
          >
            Home
          </button>
          <button
            type="button"
            className={`top-bar__link type-ui ${isGalleryActive ? 'top-bar__link--active' : ''}`}
            aria-current={activeModal === 'gallery' ? 'page' : undefined}
            onClick={() => openModal('gallery', '#gallery')}
          >
            Gallery
          </button>
          <button
            type="button"
            className={`top-bar__link type-ui ${activeModal === 'exhibitions' ? 'top-bar__link--active' : ''}`}
            aria-current={activeModal === 'exhibitions' ? 'page' : undefined}
            onClick={() => openModal('exhibitions', '#exhibitions')}
          >
            Exhibitions
          </button>
          <button
            type="button"
            className={`top-bar__link type-ui ${activeModal === 'visit' ? 'top-bar__link--active' : ''}`}
            aria-current={activeModal === 'visit' ? 'page' : undefined}
            onClick={() => openModal('visit', '#visit')}
          >
            Visit
          </button>
        </nav>

        <div className="top-bar__actions">
          {webglSupported && (
            <button
              type="button"
              className="top-bar__mode-pill type-caption"
              onClick={() => setViewMode(viewMode === '3d' ? '2d' : '3d')}
            >
              <Icon name="view2d" size={16} />
              <span>{viewMode === '3d' ? '2D Editorial' : '3D Hall'}</span>
            </button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={() => openModal('tickets', '#tickets')}
          >
            Tickets
          </Button>
          <Button
            variant="outline"
            iconOnly
            className="top-bar__menu-btn"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Icon name="menu" size={20} />
          </Button>
        </div>
      </div>
    </header>
  );
}

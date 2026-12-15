import { useEffect, useRef } from 'react';
import { MUSEUM_INFO } from '../data/museum';
import { useMuseumStore, type OverlayModal } from '../store/useMuseumStore';
import { Button } from './Button';
import { Icon } from './Icons';
import { safeSetHash } from '../utils/urlHash';

export function MobileMenu() {
  const mobileMenuOpen = useMuseumStore((s) => s.mobileMenuOpen);
  const viewMode = useMuseumStore((s) => s.viewMode);
  const webglSupported = useMuseumStore((s) => s.webglSupported);
  const setMobileMenuOpen = useMuseumStore((s) => s.setMobileMenuOpen);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mobileMenuOpen) {
      closeBtnRef.current?.focus();
    }
  }, [mobileMenuOpen]);

  if (!mobileMenuOpen) return null;

  const openModal = (modal: Exclude<OverlayModal, null>, hash: string) => {
    setActiveModal(modal);
    safeSetHash(hash);
  };

  const goHome = () => {
    setMobileMenuOpen(false);
    setActiveModal(null);
    if (viewMode === '2d') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      safeSetHash('#home');
    } else {
      jumpToScroll(0, '#home');
    }
  };

  return (
    <div
      className="mobile-drawer"
      data-theme="light"
      role="dialog"
      aria-modal="true"
      aria-label="Museum navigation menu"
    >
      <div className="mobile-drawer__head">
        <span className="top-bar__brand">{MUSEUM_INFO.name}</span>
        <Button
          ref={closeBtnRef}
          variant="outline"
          iconOnly
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Icon name="close" size={20} />
        </Button>
      </div>

      <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
        <button type="button" className="mobile-drawer__link type-h2" onClick={goHome}>
          Home
        </button>
        <button
          type="button"
          className="mobile-drawer__link type-h2"
          onClick={() => openModal('gallery', '#gallery')}
        >
          Gallery (10 Works)
        </button>
        <button
          type="button"
          className="mobile-drawer__link type-h2"
          onClick={() => openModal('exhibitions', '#exhibitions')}
        >
          Exhibitions
        </button>
        <button
          type="button"
          className="mobile-drawer__link type-h2"
          onClick={() => openModal('visit', '#visit')}
        >
          Visit
        </button>
      </nav>

      <div className="mobile-drawer__footer">
        <Button
          variant="primary"
          size="lg"
          onClick={() => openModal('tickets', '#tickets')}
        >
          Book timed tickets
        </Button>
        {webglSupported && (
          <Button
            variant="outline"
            size="md"
            onClick={() => setViewMode(viewMode === '3d' ? '2d' : '3d')}
          >
            <Icon name="view2d" size={16} />
            <span>{viewMode === '3d' ? 'Switch to Light-Mode 2D Guide' : 'Enter 3D Museum Walkthrough'}</span>
          </Button>
        )}
      </div>
    </div>
  );
}

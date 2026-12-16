import { useEffect } from 'react';
import { WAYPOINTS } from '../data/waypoints';
import { useMuseumStore } from '../store/useMuseumStore';
import { safeSetHash } from '../utils/urlHash';

/**
 * Keyboard navigation across the virtual museum:
 * - ArrowDown / ArrowRight: next waypoint (Exterior -> Lobby -> Work I -> Work II -> Work III)
 * - ArrowUp / ArrowLeft: previous waypoint
 * - G: toggle Gallery Grid overlay
 * - V: toggle 2D / 3D view
 * - Escape: close open overlay or mobile menu
 */
export function useKeyboardNavigation() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isFormInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      const store = useMuseumStore.getState();

      if (e.key === 'Escape') {
        if (store.mobileMenuOpen) {
          e.preventDefault();
          store.setMobileMenuOpen(false);
          return;
        }
        if (store.activeModal !== null) {
          e.preventDefault();
          store.setActiveModal(null);
          if (
            ['#gallery', '#exhibitions', '#visit', '#tickets'].includes(
              window.location.hash.toLowerCase(),
            )
          ) {
            safeSetHash('#home', true);
          }
          return;
        }
      }

      if (
        isFormInput ||
        store.activeModal !== null ||
        store.mobileMenuOpen ||
        store.detailsOpen
      ) {
        return;
      }

      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        store.setActiveModal('gallery');
        return;
      }

      if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        store.setViewMode(store.viewMode === '3d' ? '2d' : '3d');
        return;
      }

      if (store.viewMode !== '3d') return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        const idx = WAYPOINTS.findIndex((w) => w.id === store.activeWaypoint);
        const next = WAYPOINTS[Math.min(WAYPOINTS.length - 1, idx + 1)];
        if (next && next.id !== store.activeWaypoint) {
          e.preventDefault();
          store.jumpToScroll(next.targetScroll, next.hash);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const idx = WAYPOINTS.findIndex((w) => w.id === store.activeWaypoint);
        const prev = WAYPOINTS[Math.max(0, idx - 1)];
        if (prev && prev.id !== store.activeWaypoint) {
          e.preventDefault();
          store.jumpToScroll(prev.targetScroll, prev.hash);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}

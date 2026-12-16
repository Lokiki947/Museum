import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  WAYPOINTS,
  getActivePaintingForScroll,
  getActiveWaypointForScroll,
  remapScrollToTrack,
} from '../data/waypoints';
import { useMuseumStore, walkthroughRuntime, type OverlayModal } from '../store/useMuseumStore';
import { safeSetHash } from '../utils/urlHash';

gsap.registerPlugin(ScrollTrigger);

const MODAL_HASHES: Record<string, OverlayModal> = {
  '#gallery': 'gallery',
  '#exhibitions': 'exhibitions',
  '#visit': 'visit',
  '#tickets': 'tickets',
};

export function useScrollWalkthrough(spacerRef: React.RefObject<HTMLDivElement | null>) {
  const viewMode = useMuseumStore((s) => s.viewMode);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const mobileMenuOpen = useMuseumStore((s) => s.mobileMenuOpen);
  const detailsOpen = useMuseumStore((s) => s.detailsOpen);
  const reducedMotion = useMuseumStore((s) => s.reducedMotion);

  const lenisRef = useRef<Lenis | null>(null);
  const isProgrammaticHashRef = useRef(false);

  // Pause scroll while any modal, Details lightbox, or mobile drawer is open
  useEffect(() => {
    const locked = activeModal !== null || mobileMenuOpen || detailsOpen;
    if (locked) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal, mobileMenuOpen, detailsOpen]);

  useEffect(() => {
    if (viewMode !== '3d') return;
    const spacer = spacerRef.current;
    if (!spacer) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.15,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    } else {
      lenisRef.current = null;
    }

    const updateStateFromProgress = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      walkthroughRuntime.setScrollProgress(clamped);
      walkthroughRuntime.trackT = remapScrollToTrack(clamped);

      const store = useMuseumStore.getState();
      const shouldScrim = clamped > 0.03;
      if (store.navScrolled !== shouldScrim) {
        store.setNavScrolled(shouldScrim);
      }

      const nextPainting = getActivePaintingForScroll(clamped);
      if (store.activePainting !== nextPainting) {
        store.setActivePainting(nextPainting);
      }

      const nextWaypoint = getActiveWaypointForScroll(clamped);
      if (store.activeWaypoint !== nextWaypoint) {
        const def = WAYPOINTS.find((w) => w.id === nextWaypoint);
        store.setActiveWaypoint(nextWaypoint, def?.announcement);
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: spacer,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        updateStateFromProgress(self.progress);
      },
    });

    const scrollToTarget = (targetScroll: number, hash?: string, immediate = false) => {
      const clamped = Math.max(0, Math.min(1, targetScroll));
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.round(clamped * maxScroll);
      const store = useMuseumStore.getState();

      if (hash && window.location.hash !== hash) {
        isProgrammaticHashRef.current = true;
        safeSetHash(hash);
        window.setTimeout(() => {
          isProgrammaticHashRef.current = false;
        }, 60);
      }

      if (immediate) {
        if (lenis) {
          lenis.scrollTo(targetY, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        }
        updateStateFromProgress(clamped);
        return;
      }

      if (store.reducedMotion || !lenis) {
        store.setReducedMotionFlash(true);
        window.setTimeout(() => {
          window.scrollTo({ top: targetY, behavior: 'auto' });
          updateStateFromProgress(clamped);
          window.setTimeout(() => {
            useMuseumStore.getState().setReducedMotionFlash(false);
          }, 120);
        }, 90);
        return;
      }

      lenis.scrollTo(targetY, {
        duration: 1.2,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      });
    };

    useMuseumStore.getState().registerScrollToHandler(scrollToTarget);

    // Sync initial URL hash on mount & handle browser Back/Forward
    const applyHash = (isInitial: boolean) => {
      if (isProgrammaticHashRef.current) return;
      const hash = window.location.hash.toLowerCase();
      const store = useMuseumStore.getState();

      if (hash in MODAL_HASHES) {
        store.setActiveModal(MODAL_HASHES[hash]);
        return;
      }

      const wp = WAYPOINTS.find((w) => w.hash === hash);
      if (wp) {
        if (store.activeModal !== null) store.setActiveModal(null);
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (isInitial) {
          const targetY = Math.round(wp.targetScroll * maxScroll);
          window.scrollTo({ top: targetY, behavior: 'auto' });
          updateStateFromProgress(wp.targetScroll);
        } else {
          scrollToTarget(wp.targetScroll);
        }
      } else if (!hash && store.activeModal !== null) {
        store.setActiveModal(null);
      }
    };

    applyHash(true);
    const onHashChange = () => applyHash(false);
    window.addEventListener('hashchange', onHashChange);

    // Subtle pointer parallax coordinates
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      walkthroughRuntime.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      walkthroughRuntime.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('pointermove', onPointerMove);
      useMuseumStore.getState().registerScrollToHandler(null);
      trigger.kill();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [viewMode, reducedMotion, spacerRef]);
}

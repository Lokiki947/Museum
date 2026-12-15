import { create } from 'zustand';
import type { ArtworkId } from '../data/artworks';
import type { WaypointId } from '../data/waypoints';

export type OverlayModal =
  | null
  | 'gallery'
  | 'exhibitions'
  | 'visit'
  | 'tickets'
  | 'shortcuts'
  | 'credits';

export type ViewMode = '3d' | '2d';

/**
 * Mutable transient scroll state read directly inside R3F useFrame at 60fps
 * without triggering React re-renders.
 */
export const walkthroughRuntime = {
  scrollProgress: 0,
  trackT: 0,
  pointerX: 0,
  pointerY: 0,
  onProgressDomListeners: new Set<(s: number) => void>(),
  setScrollProgress(s: number) {
    this.scrollProgress = s;
    this.onProgressDomListeners.forEach((fn) => fn(s));
  },
};

interface MuseumState {
  activeWaypoint: WaypointId;
  activePainting: ArtworkId | null;
  activeModal: OverlayModal;
  mobileMenuOpen: boolean;
  viewMode: ViewMode;
  sceneReady: boolean;
  loadProgress: number;
  webglSupported: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  announcement: string;
  reducedMotionFlash: boolean;
  navScrolled: boolean;
  scrollToHandler: ((targetScroll: number, hash?: string) => void) | null;

  setActiveWaypoint: (wp: WaypointId, announcement?: string) => void;
  setActivePainting: (id: ArtworkId | null) => void;
  setActiveModal: (modal: OverlayModal) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setViewMode: (mode: ViewMode) => void;
  setSceneReady: (ready: boolean) => void;
  setLoadProgress: (pct: number) => void;
  setCapabilities: (caps: {
    webglSupported: boolean;
    isSoftwareGl: boolean;
    reducedMotion: boolean;
  }) => void;
  setReducedMotionFlash: (active: boolean) => void;
  setNavScrolled: (scrolled: boolean) => void;
  registerScrollToHandler: (fn: ((targetScroll: number, hash?: string) => void) | null) => void;
  jumpToScroll: (targetScroll: number, hash?: string) => void;
}

export const useMuseumStore = create<MuseumState>((set, get) => ({
  activeWaypoint: 'home',
  activePainting: null,
  activeModal: null,
  mobileMenuOpen: false,
  viewMode: '3d',
  sceneReady: false,
  loadProgress: 18,
  webglSupported: true,
  isSoftwareGl: false,
  reducedMotion: false,
  announcement: 'Exterior Plaza, Alder Lagos — Museum of Nigerian Contemporary Art at dusk.',
  reducedMotionFlash: false,
  navScrolled: false,
  scrollToHandler: null,

  setActiveWaypoint: (wp, announcement) =>
    set((state) => ({
      activeWaypoint: wp,
      announcement: announcement ?? state.announcement,
    })),

  setActivePainting: (id) => set({ activePainting: id }),

  setActiveModal: (modal) =>
    set({
      activeModal: modal,
      mobileMenuOpen: false,
    }),

  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  setViewMode: (mode) =>
    set({
      viewMode: mode,
      mobileMenuOpen: false,
      sceneReady: mode === '2d' ? true : get().sceneReady,
    }),

  setSceneReady: (ready) =>
    set({
      sceneReady: ready,
      loadProgress: ready ? 100 : get().loadProgress,
    }),

  setLoadProgress: (pct) => set({ loadProgress: Math.min(100, Math.max(0, pct)) }),

  setCapabilities: ({ webglSupported, isSoftwareGl, reducedMotion }) =>
    set((state) => ({
      webglSupported,
      isSoftwareGl,
      reducedMotion,
      viewMode: !webglSupported ? '2d' : state.viewMode,
      sceneReady: !webglSupported ? true : state.sceneReady,
    })),

  setReducedMotionFlash: (active) => set({ reducedMotionFlash: active }),

  setNavScrolled: (scrolled) => set({ navScrolled: scrolled }),

  registerScrollToHandler: (fn) => set({ scrollToHandler: fn }),

  jumpToScroll: (targetScroll, hash) => {
    const handler = get().scrollToHandler;
    if (handler) {
      handler(targetScroll, hash);
    }
  },
}));

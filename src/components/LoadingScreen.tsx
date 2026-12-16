/*
 * Loader element adapted from Uiverse.io by bernethe - https://uiverse.io/bernethe/fat-impala-67
 * MIT License, Copyright (c) bernethe (Harold Bernethe Soto González)
 */
import { useEffect, useState } from 'react';
import { MUSEUM_INFO } from '../data/museum';
import { useMuseumStore } from '../store/useMuseumStore';

export function LoadingScreen() {
  const sceneReady = useMuseumStore((s) => s.sceneReady);
  const loadProgress = useMuseumStore((s) => s.loadProgress);
  const viewMode = useMuseumStore((s) => s.viewMode);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const setSceneReady = useMuseumStore((s) => s.setSceneReady);

  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const failsafe = window.setTimeout(() => {
      setSceneReady(true);
    }, 3600);
    return () => window.clearTimeout(failsafe);
  }, [setSceneReady]);

  useEffect(() => {
    if (sceneReady || viewMode === '2d') {
      const id = window.setTimeout(() => setMounted(false), 380);
      return () => window.clearTimeout(id);
    }
  }, [sceneReady, viewMode]);

  if (!mounted) return null;

  const hidden = sceneReady || viewMode === '2d';

  return (
    <div
      className={`loading-curtain ${hidden ? 'loading-curtain--hidden' : ''}`}
      data-theme="light"
      role="status"
      aria-live="polite"
      aria-label="Loading Alder Lagos 3D exhibition"
    >
      <div className="loading-curtain__brand">{MUSEUM_INFO.name}</div>
      <div className="loading-curtain__loader" aria-hidden="true" />
      <div className="loading-curtain__meta">
        <span className="type-label tabular-nums">Preparing gallery hall · {Math.round(loadProgress)}%</span>
        <button
          type="button"
          className="loading-curtain__skip type-caption"
          onClick={() => setViewMode('2d')}
        >
          Open Light-Mode 2D Editorial View
        </button>
      </div>
    </div>
  );
}

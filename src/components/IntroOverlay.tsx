import { useEffect, useRef } from 'react';
import { MUSEUM_INFO } from '../data/museum';
import { useMuseumStore, walkthroughRuntime } from '../store/useMuseumStore';
import { Icon } from './Icons';

/**
 * Architectural intro overlay over the dusk 3D cantilevered museum exterior.
 * Dissolves smoothly on the first scroll beat (s: 0.00 -> 0.075).
 */
export function IntroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const reducedMotion = useMuseumStore((s) => s.reducedMotion);

  useEffect(() => {
    const update = (s: number) => {
      const el = containerRef.current;
      if (!el) return;
      const opacity = Math.max(0, Math.min(1, 1 - s / 0.075));
      el.style.opacity = String(opacity);
      if (!reducedMotion) {
        el.style.transform = `translate3d(0, ${-(1 - opacity) * 18}px, 0)`;
      } else {
        el.style.transform = 'none';
      }
      el.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
    };

    update(walkthroughRuntime.scrollProgress);
    walkthroughRuntime.onProgressDomListeners.add(update);
    return () => {
      walkthroughRuntime.onProgressDomListeners.delete(update);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="intro-overlay" data-theme="dark">
      <div className="intro-overlay__top">
        <p className="intro-overlay__eyebrow type-label">
          VICTORIA ISLAND, LAGOS · CURRENT EXHIBITION
        </p>
        <h1 className="intro-overlay__title type-display">{MUSEUM_INFO.heroTitle}</h1>
        <div className="intro-overlay__meta">
          <p className="type-subtitle">{MUSEUM_INFO.heroSubtitle}</p>
          <p className="intro-overlay__dates type-body-sm tabular-nums">
            {MUSEUM_INFO.heroDates}
          </p>
        </div>
      </div>

      <div className="intro-overlay__bottom">
        <button
          type="button"
          className="intro-overlay__cue type-ui"
          onClick={() => jumpToScroll(0.16, '#lobby')}
        >
          <Icon name="arrowDown" size={16} />
          <span>Scroll to enter the museum</span>
        </button>

        <button
          type="button"
          className="intro-overlay__secondary type-caption"
          onClick={() => setViewMode('2d')}
        >
          <span>Open Light-Mode 2D Guide</span>
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
    </div>
  );
}

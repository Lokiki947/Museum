import { useEffect, useRef } from 'react';
import { WAYPOINTS } from '../data/waypoints';
import { useMuseumStore, walkthroughRuntime } from '../store/useMuseumStore';

/**
 * Sleek Horizontal Bottom Exhibition Timeline Scrubber (inspired by Bruegel timeline).
 * Shows architectural room stops (Plaza, Lobby) and all 7 numbered artworks with a smooth
 * continuous brass/vermilion progress needle synchronized at 60fps.
 */
export function ScrollProgressRail() {
  const activeWaypoint = useMuseumStore((s) => s.activeWaypoint);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const trackFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = (s: number) => {
      if (trackFillRef.current) {
        trackFillRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, s))})`;
      }
    };
    update(walkthroughRuntime.scrollProgress);
    walkthroughRuntime.onProgressDomListeners.add(update);
    return () => {
      walkthroughRuntime.onProgressDomListeners.delete(update);
    };
  }, []);

  if (activeModal !== null) return null;

  return (
    <nav
      className="timeline-bar"
      data-theme="light"
      aria-label="Museum walkthrough exhibition timeline"
    >
      <div className="timeline-bar__inner">
        <div className="timeline-bar__track" aria-hidden="true">
          <div ref={trackFillRef} className="timeline-bar__fill" />
        </div>

        <div className="timeline-bar__stops">
          {WAYPOINTS.map((wp) => {
            const active = activeWaypoint === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                className={`timeline-bar__stop ${active ? 'timeline-bar__stop--active' : ''}`}
                aria-label={`Jump to ${wp.label}`}
                aria-current={active ? 'step' : undefined}
                onClick={() => jumpToScroll(wp.targetScroll, wp.hash)}
              >
                <span className="timeline-bar__tick" aria-hidden="true" />
                <span className="timeline-bar__code type-label tabular-nums">{wp.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

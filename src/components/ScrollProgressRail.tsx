import { useCallback, useEffect, useRef, useState } from 'react';
import { ARTWORK_MAP, ARTWORKS } from '../data/artworks';
import { HOLD_ZONES, WAYPOINTS } from '../data/waypoints';
import { useMuseumStore, walkthroughRuntime } from '../store/useMuseumStore';
import { safeSetHash } from '../utils/urlHash';
import { Icon } from './Icons';

const TICK_COUNT = 61;

/**
 * Tactile Precision Ruler & Wave-Magnified Playhead Timeline Scrubber:
 * - Floating architectural pill dock inspired by the user's precision timeline references
 * - 61 graduated ruler ticks that physically expand in a smooth Gaussian wave around the
 *   playhead needle (and hover cursor) at 60fps via direct DOM updates
 * - Active artwork hold-zone range band with crisp diamond caps
 * - Floating obsidian pill playhead capsule + vertical needle supporting 1:1 Pointer Events
 *   drag scrubbing (`setPointerCapture`) directly through the 3D museum
 */
export function ScrollProgressRail() {
  const activeWaypoint = useMuseumStore((s) => s.activeWaypoint);
  const activePainting = useMuseumStore((s) => s.activePainting);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const detailsOpen = useMuseumStore((s) => s.detailsOpen);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const rulerRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);
  const needleLabelRef = useRef<HTMLSpanElement>(null);
  const tickRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const hoverNormRef = useRef<number | null>(null);
  const draggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const getBadgeForProgress = useCallback((s: number): string => {
    for (const wp of WAYPOINTS) {
      if (s >= wp.range[0] && s < wp.range[1]) {
        if (wp.id === 'home') return 'PLAZA';
        if (wp.id === 'lobby') return 'LOBBY';
        if (wp.id === 'painting-10') return '10';
        return wp.shortLabel;
      }
    }
    return '10';
  }, []);

  // Update playhead needle position and wave-magnified tick heights at 60fps
  const paintRulerVisuals = useCallback(
    (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const focus = hoverNormRef.current !== null ? hoverNormRef.current : clamped;

      if (needleRef.current) {
        needleRef.current.style.left = `${clamped * 100}%`;
      }
      if (needleLabelRef.current) {
        needleLabelRef.current.textContent = getBadgeForProgress(clamped);
      }

      const sigma = 0.075;
      const twoSigmaSq = 2 * sigma * sigma;

      for (let i = 0; i < TICK_COUNT; i++) {
        const el = tickRefs.current[i];
        if (!el) continue;
        const pos = i / (TICK_COUNT - 1);
        const dist = pos - focus;
        const wave = Math.exp(-(dist * dist) / twoSigmaSq);
        const isMajor = i % 5 === 0;
        const baseH = isMajor ? 11 : 7;
        const h = baseH + wave * 12;
        el.style.height = `${h.toFixed(1)}px`;
        el.style.opacity = `${(0.38 + wave * 0.62).toFixed(2)}`;
      }
    },
    [getBadgeForProgress],
  );

  useEffect(() => {
    paintRulerVisuals(walkthroughRuntime.scrollProgress);
    const onProgress = (s: number) => paintRulerVisuals(s);
    walkthroughRuntime.onProgressDomListeners.add(onProgress);
    return () => {
      walkthroughRuntime.onProgressDomListeners.delete(onProgress);
    };
  }, [paintRulerVisuals]);

  if (activeModal !== null || detailsOpen) return null;

  const clientXToProgress = (clientX: number): number => {
    const rect = rulerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return walkthroughRuntime.scrollProgress;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setIsDragging(true);
    const next = clientXToProgress(e.clientX);
    hoverNormRef.current = next;
    paintRulerVisuals(next);
    jumpToScroll(next, undefined, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const next = clientXToProgress(e.clientX);
    hoverNormRef.current = next;
    if (draggingRef.current) {
      paintRulerVisuals(next);
      jumpToScroll(next, undefined, true);
    } else {
      paintRulerVisuals(walkthroughRuntime.scrollProgress);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      draggingRef.current = false;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handlePointerLeave = () => {
    if (!draggingRef.current) {
      hoverNormRef.current = null;
      paintRulerVisuals(walkthroughRuntime.scrollProgress);
    }
  };

  const activeHold = activePainting
    ? HOLD_ZONES.find((z) => z.paintingId === activePainting) ?? null
    : null;

  const activeWaypointDef =
    WAYPOINTS.find((w) => w.id === activeWaypoint) ?? WAYPOINTS[0];
  const activeCounterText = activePainting
    ? `${ARTWORK_MAP[activePainting].code} / ${String(ARTWORKS.length).padStart(2, '0')}`
    : activeWaypoint === 'lobby'
      ? 'LOBBY'
      : 'PLAZA';

  return (
    <nav
      className={`ruler-timeline ${isDragging ? 'ruler-timeline--dragging' : ''}`}
      data-theme="light"
      aria-label="Museum walkthrough precision ruler timeline"
    >
      <div className="ruler-timeline__pill">
        {/* Left Live Stop Readout + Room Chip */}
        <div className="ruler-timeline__meta">
          <span className="ruler-timeline__code tabular-nums">{activeCounterText}</span>
          <span className="ruler-timeline__room-chip">{activeWaypointDef.label}</span>
        </div>

        {/* Center Graduated Ruler Track with Wave-Magnified Ticks & Draggable Black Playhead */}
        <div className="ruler-timeline__track-wrap">
          {/* Major Waypoint Quick-Jump Labels above Ruler */}
          <div className="ruler-timeline__labels">
            {WAYPOINTS.map((wp) => {
              const isCurrent = activeWaypoint === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  className={`ruler-timeline__wp-btn tabular-nums ${isCurrent ? 'ruler-timeline__wp-btn--active' : ''}`}
                  style={{ left: `${wp.targetScroll * 100}%` }}
                  aria-label={`Jump to ${wp.label}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => jumpToScroll(wp.targetScroll, wp.hash)}
                >
                  {wp.id === 'painting-10' ? '10' : wp.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Interactive Pointer-Captured Graduated Ruler */}
          <div
            ref={rulerRef}
            className="ruler-timeline__scrubber"
            role="slider"
            tabIndex={0}
            aria-label="Scrub museum walkthrough progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(walkthroughRuntime.scrollProgress * 100)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerLeave}
          >
            {/* Active Artwork Hold-Zone Highlight Range Band (Image 3 accent) */}
            {activeHold && (
              <div
                className="ruler-timeline__range"
                aria-hidden="true"
                style={{
                  left: `${activeHold.scrollStart * 100}%`,
                  width: `${Math.max(2, (activeHold.scrollEnd - activeHold.scrollStart) * 100)}%`,
                }}
              >
                <span className="ruler-timeline__range-cap ruler-timeline__range-cap--start" />
                <span className="ruler-timeline__range-cap ruler-timeline__range-cap--end" />
              </div>
            )}

            {/* 61 Wave-Magnified Graduated Hairline Ticks */}
            <div className="ruler-timeline__ticks" aria-hidden="true">
              {Array.from({ length: TICK_COUNT }).map((_, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    tickRefs.current[i] = el;
                  }}
                  className={`ruler-timeline__tick ${i % 5 === 0 ? 'ruler-timeline__tick--major' : ''}`}
                />
              ))}
            </div>

            {/* Floating Obsidian Capsule + Crisp Vertical Playhead Needle (Image 4 signature) */}
            <div ref={needleRef} className="ruler-timeline__needle" aria-hidden="true">
              <span ref={needleLabelRef} className="ruler-timeline__needle-badge tabular-nums">
                PLAZA
              </span>
              <span className="ruler-timeline__needle-stem" />
            </div>
          </div>
        </div>

        {/* Right Circular Action Pill (Gallery Index Grid) */}
        <button
          type="button"
          className="ruler-timeline__circle-btn"
          aria-label="Open full gallery collection index"
          title="All 10 gallery stops & 9 heritage sculptures"
          onClick={() => {
            setActiveModal('gallery');
            safeSetHash('#gallery');
          }}
        >
          <Icon name="grid" size={16} />
        </button>
      </div>
    </nav>
  );
}

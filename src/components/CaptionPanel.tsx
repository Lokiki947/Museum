import { useEffect, useState } from 'react';
import { ARTWORK_MAP, ARTWORKS, type Artwork } from '../data/artworks';
import { WAYPOINTS } from '../data/waypoints';
import { useMuseumStore } from '../store/useMuseumStore';
import { Button } from './Button';
import { Icon } from './Icons';
import { safeSetHash } from '../utils/urlHash';

/**
 * Refined In-Exhibition Viewer HUD inspired by Louvre / Bruegel / Framed-Stage museum designs.
 * Keeps the 3D artwork 100% unobstructed:
 * - Clean left/right edge arrows to step between works
 * - Frosted-ivory floating bottom plaque with `01 / 10` counter, title, artist, and expandable curatorial drawer
 */
export function CaptionPanel() {
  const activePainting = useMuseumStore((s) => s.activePainting);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);

  const [displayedArtwork, setDisplayedArtwork] = useState<Artwork>(ARTWORKS[0]);
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    if (activePainting) {
      setDisplayedArtwork(ARTWORK_MAP[activePainting]);
      setNoteOpen(false);
    }
  }, [activePainting]);

  const isVisible = activePainting !== null && activeModal === null;
  const currentIdx = displayedArtwork.index - 1;
  const prevArtwork = currentIdx > 0 ? ARTWORKS[currentIdx - 1] : null;
  const nextArtwork = currentIdx < ARTWORKS.length - 1 ? ARTWORKS[currentIdx + 1] : null;

  const goToArtwork = (artwork: Artwork) => {
    const wp = WAYPOINTS.find((w) => w.id === artwork.waypointId);
    if (wp) jumpToScroll(wp.targetScroll, wp.hash);
  };

  return (
    <div
      className={`exhibition-hud ${isVisible ? 'exhibition-hud--visible' : ''}`}
      data-theme="light"
      aria-hidden={!isVisible}
    >
      {/* Floating Left / Right Edge Artwork Steppers (unobstructed center view) */}
      <button
        type="button"
        className="exhibition-hud__edge-btn exhibition-hud__edge-btn--prev"
        disabled={!prevArtwork}
        tabIndex={isVisible && prevArtwork ? 0 : -1}
        aria-label={prevArtwork ? `Previous artwork: ${prevArtwork.title}` : 'No previous artwork'}
        onClick={() => prevArtwork && goToArtwork(prevArtwork)}
      >
        <Icon name="chevronLeft" size={20} />
      </button>

      <button
        type="button"
        className="exhibition-hud__edge-btn exhibition-hud__edge-btn--next"
        disabled={!nextArtwork}
        tabIndex={isVisible && nextArtwork ? 0 : -1}
        aria-label={nextArtwork ? `Next artwork: ${nextArtwork.title}` : 'No next artwork'}
        onClick={() => nextArtwork && goToArtwork(nextArtwork)}
      >
        <Icon name="chevronRight" size={20} />
      </button>

      {/* Bottom-Centered Frosted-Ivory Exhibition Plaque + Expandable Curatorial Sheet */}
      <aside className="exhibition-hud__dock" aria-label="Current painting details">
        {noteOpen && (
          <div className="exhibition-hud__sheet" role="region" aria-label="Curatorial essay and specifications">
            <div className="exhibition-hud__sheet-head">
              <div>
                <p className="exhibition-hud__eyebrow type-label">
                  {displayedArtwork.roomLabel} · {displayedArtwork.category}
                </p>
                <p className="type-caption tabular-nums exhibition-hud__specs">
                  {displayedArtwork.medium} · {displayedArtwork.dimensionsLabel}
                </p>
              </div>
              <button
                type="button"
                className="exhibition-hud__sheet-close"
                aria-label="Close curatorial note"
                onClick={() => setNoteOpen(false)}
              >
                <Icon name="close" size={16} />
              </button>
            </div>
            <p className="type-body-sm exhibition-hud__desc">{displayedArtwork.description}</p>
            <p className="type-caption exhibition-hud__curatorial">{displayedArtwork.curatorialNote}</p>
            <div className="exhibition-hud__sheet-foot">
              <span className="type-caption exhibition-hud__provenance">{displayedArtwork.provenance}</span>
              {displayedArtwork.index === ARTWORKS.length && (
                <div className="exhibition-hud__end-actions">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setActiveModal('tickets');
                      safeSetHash('#tickets');
                    }}
                  >
                    Book timed tickets
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="exhibition-hud__bar">
          <div className="exhibition-hud__counter tabular-nums" aria-label={`Artwork ${displayedArtwork.index} of ${ARTWORKS.length}`}>
            <span className="exhibition-hud__counter-current">{displayedArtwork.code}</span>
            <span className="exhibition-hud__counter-sep" aria-hidden="true">/</span>
            <span className="exhibition-hud__counter-total">
              {String(ARTWORKS.length).padStart(2, '0')}
            </span>
          </div>

          <div className="exhibition-hud__identity">
            <h2 className="exhibition-hud__title type-h4">{displayedArtwork.title}</h2>
            <p className="exhibition-hud__meta type-caption">
              <span>{displayedArtwork.artist}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{displayedArtwork.year}</span>
              <span aria-hidden="true"> · </span>
              <span>{displayedArtwork.artistOrigin}</span>
            </p>
          </div>

          <div className="exhibition-hud__actions">
            <button
              type="button"
              className={`exhibition-hud__pill type-caption ${noteOpen ? 'exhibition-hud__pill--active' : ''}`}
              aria-expanded={noteOpen}
              tabIndex={isVisible ? 0 : -1}
              onClick={() => setNoteOpen((prev) => !prev)}
            >
              <Icon name="bookOpen" size={16} />
              <span>{noteOpen ? 'Hide note' : 'Wall note'}</span>
            </button>

            <button
              type="button"
              className="exhibition-hud__pill type-caption"
              tabIndex={isVisible ? 0 : -1}
              onClick={() => {
                setActiveModal('gallery');
                safeSetHash('#gallery');
              }}
            >
              <Icon name="grid" size={16} />
              <span>All {String(ARTWORKS.length).padStart(2, '0')}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ARTWORK_MAP,
  ARTWORKS,
  HERITAGE_SCULPTURES,
  type Artwork,
} from '../data/artworks';
import { WAYPOINTS } from '../data/waypoints';
import { getArtworkPreviewUrl } from '../scene/textures/paintingTextures';
import { useMuseumStore } from '../store/useMuseumStore';
import { Icon } from './Icons';

/**
 * Unobstructed Museum Placard Card (pre-expand) + Full-Screen Split Details Lightbox:
 * - Pre-expand: floats cleanly at the lower-left above the precision ruler timeline,
 *   keeping the 3D artwork 100% clear. Includes `< 1 / 10 >` stepping, `Listen` audio
 *   narration (Web Speech API), and deep emerald `Details` expand button.
 * - Expanded Details: split viewport (70% warm linen artwork stage with circular `<` `>`
 *   arrows + 30% crisp white catalogue panel with Date/Medium/Dimensions table, full
 *   curatorial write-up, audio guide, and sticky `< Previous · X of 10 · Next >` footer).
 */
export function CaptionPanel() {
  const activePainting = useMuseumStore((s) => s.activePainting);
  const activeSculptureId = useMuseumStore((s) => s.activeSculptureId);
  const setActiveSculptureId = useMuseumStore((s) => s.setActiveSculptureId);
  const detailsOpen = useMuseumStore((s) => s.detailsOpen);
  const setDetailsOpen = useMuseumStore((s) => s.setDetailsOpen);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const [displayedArtwork, setDisplayedArtwork] = useState<Artwork>(ARTWORKS[0]);
  const [placardDismissed, setPlacardDismissed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stopAudio = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  // Sync displayed artwork when arriving at a hold zone
  useEffect(() => {
    if (!activePainting) {
      setPlacardDismissed(false);
      stopAudio();
      return;
    }
    setDisplayedArtwork(ARTWORK_MAP[activePainting]);
    setPlacardDismissed(false);
    stopAudio();
  }, [activePainting, stopAudio]);

  // If user clicks a vitrine in Room 10, make sure the placard is visible
  useEffect(() => {
    if (activePainting === 'painting-10') {
      setPlacardDismissed(false);
      stopAudio();
    }
  }, [activeSculptureId, activePainting, stopAudio]);

  // Stop narration on unmount
  useEffect(() => () => stopAudio(), [stopAudio]);

  const isVisible = activePainting !== null && activeModal === null;
  const currentIdx = displayedArtwork.index - 1;
  const prevArtwork = currentIdx > 0 ? ARTWORKS[currentIdx - 1] : null;
  const nextArtwork = currentIdx < ARTWORKS.length - 1 ? ARTWORKS[currentIdx + 1] : null;

  const isSculptureRoom = Boolean(displayedArtwork.isSculptureRoom);
  const activeSculptureIdx = Math.max(
    0,
    HERITAGE_SCULPTURES.findIndex((s) => s.id === activeSculptureId),
  );
  const activeSculpture = HERITAGE_SCULPTURES[activeSculptureIdx] ?? HERITAGE_SCULPTURES[0];

  const plateSrc = useMemo(() => {
    if (isSculptureRoom) return activeSculpture.imageSrc;
    return getArtworkPreviewUrl(displayedArtwork);
  }, [displayedArtwork, isSculptureRoom, activeSculpture.imageSrc]);

  const goToArtwork = useCallback(
    (artwork: Artwork) => {
      stopAudio();
      setDisplayedArtwork(artwork);
      const wp = WAYPOINTS.find((w) => w.id === artwork.waypointId);
      if (wp) jumpToScroll(wp.targetScroll, wp.hash, detailsOpen);
    },
    [jumpToScroll, stopAudio, detailsOpen],
  );

  // Keyboard navigation inside the Expanded Details Lightbox
  useEffect(() => {
    if (!detailsOpen || activeModal !== null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        stopAudio();
        setDetailsOpen(false);
      } else if (e.key === 'ArrowLeft' && prevArtwork) {
        e.preventDefault();
        goToArtwork(prevArtwork);
      } else if (e.key === 'ArrowRight' && nextArtwork) {
        e.preventDefault();
        goToArtwork(nextArtwork);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailsOpen, activeModal, prevArtwork, nextArtwork, goToArtwork, setDetailsOpen, stopAudio]);

  const handleToggleListen = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      stopAudio();
      return;
    }

    window.speechSynthesis.cancel();
    const narrationText = isSculptureRoom
      ? `${activeSculpture.title}. ${activeSculpture.culture}, ${activeSculpture.era}. ${activeSculpture.summary} ${activeSculpture.history}`
      : `${displayedArtwork.title}, by ${displayedArtwork.artist}, ${displayedArtwork.year}. ${displayedArtwork.description} ${displayedArtwork.curatorialNote}`;

    const utterance = new SpeechSynthesisUtterance(narrationText);
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const displayTitle = isSculptureRoom ? activeSculpture.title : displayedArtwork.title;
  const displayArtistLine = isSculptureRoom
    ? `${activeSculpture.culture}, ${activeSculpture.era}`
    : `${displayedArtwork.artist}, ${displayedArtwork.year}`;
  const displayMediumLine = isSculptureRoom
    ? activeSculpture.material
    : displayedArtwork.medium;

  const cleanMedium = displayedArtwork.medium.split('·')[0].trim();

  return (
    <>
      {/* 1. PRE-EXPAND VIEW: Unobstructed Floating Museum Placard Card */}
      <div
        className={`museum-placard-layer ${isVisible && !detailsOpen ? 'museum-placard-layer--visible' : ''}`}
        data-theme="light"
        aria-hidden={!isVisible || detailsOpen}
      >
        {placardDismissed ? (
          <button
            type="button"
            className="museum-placard__reopen type-caption"
            tabIndex={isVisible && !detailsOpen ? 0 : -1}
            onClick={() => setPlacardDismissed(false)}
          >
            <span className="tabular-nums">
              {displayedArtwork.index} / {ARTWORKS.length}
            </span>
            <span>·</span>
            <span>{displayTitle}</span>
            <Icon name="maximize" size={16} />
          </button>
        ) : (
          <aside className="museum-placard" aria-label="Artwork placard">
            <div className="museum-placard__top">
              <div className="museum-placard__copy">
                <h2 className="museum-placard__title">{displayTitle}</h2>
                <p className="museum-placard__artist">{displayArtistLine}</p>
                <p className="museum-placard__medium">{displayMediumLine}</p>
              </div>
              <button
                type="button"
                className="museum-placard__close"
                tabIndex={isVisible && !detailsOpen ? 0 : -1}
                aria-label="Hide artwork placard"
                onClick={() => {
                  stopAudio();
                  setPlacardDismissed(true);
                }}
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            {isSculptureRoom && (
              <div
                className="museum-placard__sculptures"
                role="tablist"
                aria-label="Select sculpture vitrine"
              >
                {HERITAGE_SCULPTURES.map((sc) => {
                  const selected = sc.id === activeSculpture.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      tabIndex={isVisible && !detailsOpen ? 0 : -1}
                      className={`museum-placard__sc-chip tabular-nums ${selected ? 'museum-placard__sc-chip--active' : ''}`}
                      onClick={() => setActiveSculptureId(sc.id)}
                      title={`${sc.title} (${sc.culture})`}
                    >
                      {sc.code}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="museum-placard__footer">
              <div className="museum-placard__nav">
                <button
                  type="button"
                  className="museum-placard__arrow"
                  disabled={!prevArtwork}
                  tabIndex={isVisible && !detailsOpen && prevArtwork ? 0 : -1}
                  aria-label={prevArtwork ? `Previous artwork: ${prevArtwork.title}` : 'At first artwork'}
                  onClick={() => prevArtwork && goToArtwork(prevArtwork)}
                >
                  <Icon name="chevronLeft" size={16} />
                </button>
                <span className="museum-placard__count tabular-nums">
                  {displayedArtwork.index} / {ARTWORKS.length}
                </span>
                <button
                  type="button"
                  className="museum-placard__arrow"
                  disabled={!nextArtwork}
                  tabIndex={isVisible && !detailsOpen && nextArtwork ? 0 : -1}
                  aria-label={nextArtwork ? `Next artwork: ${nextArtwork.title}` : 'At last artwork'}
                  onClick={() => nextArtwork && goToArtwork(nextArtwork)}
                >
                  <Icon name="chevronRight" size={16} />
                </button>
              </div>

              <div className="museum-placard__actions">
                <button
                  type="button"
                  className={`museum-placard__btn museum-placard__btn--listen ${isSpeaking ? 'museum-placard__btn--speaking' : ''}`}
                  tabIndex={isVisible && !detailsOpen ? 0 : -1}
                  aria-pressed={isSpeaking}
                  onClick={handleToggleListen}
                >
                  <Icon name={isSpeaking ? 'volumeOff' : 'volume'} size={16} />
                  <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                </button>

                <button
                  type="button"
                  className="museum-placard__btn museum-placard__btn--details"
                  tabIndex={isVisible && !detailsOpen ? 0 : -1}
                  onClick={() => setDetailsOpen(true)}
                >
                  <Icon name="maximize" size={16} />
                  <span>Details</span>
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* 2. EXPANDED DETAILS VIEW: Full-Screen Split Museum Lightbox */}
      {detailsOpen && activeModal === null && (
        <div
          className="details-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="details-lightbox-title"
          data-theme="light"
        >
          {/* Left Warm-Linen Artwork Stage */}
          <div className="details-lightbox__stage">
            <button
              type="button"
              className="details-lightbox__stage-arrow details-lightbox__stage-arrow--prev"
              disabled={!prevArtwork}
              aria-label={prevArtwork ? `Previous artwork: ${prevArtwork.title}` : 'At first artwork'}
              onClick={() => prevArtwork && goToArtwork(prevArtwork)}
            >
              <Icon name="chevronLeft" size={16} />
            </button>

            <figure className="details-lightbox__figure">
              <img
                src={plateSrc}
                alt={`${displayTitle} — ${displayArtistLine}`}
                className="details-lightbox__img"
              />
            </figure>

            <button
              type="button"
              className="details-lightbox__stage-arrow details-lightbox__stage-arrow--next"
              disabled={!nextArtwork}
              aria-label={nextArtwork ? `Next artwork: ${nextArtwork.title}` : 'At last artwork'}
              onClick={() => nextArtwork && goToArtwork(nextArtwork)}
            >
              <Icon name="chevronRight" size={16} />
            </button>
          </div>

          {/* Right Pure-White Curatorial Catalogue Panel */}
          <aside className="details-lightbox__panel">
            <div className="details-lightbox__panel-head">
              <button
                type="button"
                className="details-lightbox__close"
                aria-label="Close expanded details"
                onClick={() => {
                  stopAudio();
                  setDetailsOpen(false);
                }}
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            <div className="details-lightbox__scroll">
              <p className="details-lightbox__eyebrow type-label">
                {isSculptureRoom ? 'HERITAGE SCULPTURE' : displayedArtwork.category.toUpperCase()}
              </p>

              <h2 id="details-lightbox-title" className="details-lightbox__title">
                {displayTitle}
              </h2>

              <p className="details-lightbox__artist">
                {isSculptureRoom ? activeSculpture.culture : displayedArtwork.artist}
              </p>

              {/* Clean 2-Column Museum Catalogue Metadata Table */}
              <dl className="details-lightbox__specs">
                <div className="details-lightbox__spec-row">
                  <dt>Date</dt>
                  <dd className="tabular-nums">
                    {isSculptureRoom ? activeSculpture.era : displayedArtwork.year}
                  </dd>
                </div>
                <div className="details-lightbox__spec-row">
                  <dt>Medium</dt>
                  <dd>{isSculptureRoom ? activeSculpture.material : cleanMedium}</dd>
                </div>
                <div className="details-lightbox__spec-row">
                  <dt>{isSculptureRoom ? 'Region' : 'Dimensions'}</dt>
                  <dd className="tabular-nums">
                    {isSculptureRoom ? activeSculpture.region : displayedArtwork.dimensionsLabel}
                  </dd>
                </div>
                <div className="details-lightbox__spec-row">
                  <dt>Location</dt>
                  <dd>{displayedArtwork.roomLabel}</dd>
                </div>
              </dl>

              {/* Curatorial Essay & Catalogue Provenance */}
              <div className="details-lightbox__essay">
                <p>{isSculptureRoom ? activeSculpture.summary : displayedArtwork.description}</p>
                <p>{isSculptureRoom ? activeSculpture.history : displayedArtwork.curatorialNote}</p>
                <p className="details-lightbox__provenance">
                  {isSculptureRoom
                    ? `Catalogue · Alder Lagos Nigerian Traditional Arts Sanctuary (${activeSculpture.code} of 9).`
                    : displayedArtwork.provenance}
                </p>

                <button
                  type="button"
                  className={`museum-placard__btn museum-placard__btn--listen details-lightbox__listen ${isSpeaking ? 'museum-placard__btn--speaking' : ''}`}
                  aria-pressed={isSpeaking}
                  onClick={handleToggleListen}
                >
                  <Icon name={isSpeaking ? 'volumeOff' : 'volume'} size={16} />
                  <span>{isSpeaking ? 'Stop audio guide' : 'Listen to audio guide'}</span>
                </button>
              </div>

              {/* In Room 10: Switch smoothly across all 9 Traditional Nigerian Sculptures */}
              {isSculptureRoom && (
                <div className="details-lightbox__sculptures">
                  <p className="details-lightbox__sculptures-label type-label">
                    SANCTUARY VITRINES (9 SCULPTURES)
                  </p>
                  <div className="details-lightbox__sculpture-grid">
                    {HERITAGE_SCULPTURES.map((sc) => {
                      const selected = sc.id === activeSculpture.id;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          className={`details-lightbox__sc-pill ${selected ? 'details-lightbox__sc-pill--active' : ''}`}
                          onClick={() => setActiveSculptureId(sc.id)}
                        >
                          <span className="tabular-nums">{sc.code}</span>
                          <span>{sc.culture.split('·')[0].trim()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Bottom Navigation Footer (< Previous · 5 of 10 · Next >) */}
            <footer className="details-lightbox__footer">
              <button
                type="button"
                className="details-lightbox__foot-btn"
                disabled={!prevArtwork}
                onClick={() => prevArtwork && goToArtwork(prevArtwork)}
              >
                <Icon name="chevronLeft" size={16} />
                <span>Previous</span>
              </button>

              <span className="details-lightbox__foot-count tabular-nums">
                {displayedArtwork.index} of {ARTWORKS.length}
              </span>

              <button
                type="button"
                className="details-lightbox__foot-btn"
                disabled={!nextArtwork}
                onClick={() => nextArtwork && goToArtwork(nextArtwork)}
              >
                <span>Next</span>
                <Icon name="chevronRight" size={16} />
              </button>
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}

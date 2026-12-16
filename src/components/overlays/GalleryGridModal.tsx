import { useMemo, useState } from 'react';
import {
  ARTWORKS,
  ARTWORK_CATEGORIES,
  HERITAGE_SCULPTURES,
  type Artwork,
  type ArtworkCategory,
} from '../../data/artworks';
import { MUSEUM_INFO } from '../../data/museum';
import { WAYPOINTS } from '../../data/waypoints';
import { getArtworkPreviewUrl } from '../../scene/textures/paintingTextures';
import { useMuseumStore } from '../../store/useMuseumStore';
import { Button } from '../Button';
import { Icon } from '../Icons';
import { ModalShell } from './ModalShell';
import { safeSetHash } from '../../utils/urlHash';

interface GalleryGridModalProps {
  onClose: () => void;
}

export function GalleryGridModal({ onClose }: GalleryGridModalProps) {
  const activePainting = useMuseumStore((s) => s.activePainting);
  const setActiveSculptureId = useMuseumStore((s) => s.setActiveSculptureId);
  const viewMode = useMuseumStore((s) => s.viewMode);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const [category, setCategory] = useState<'All' | ArtworkCategory>('All');

  const previews = useMemo(
    () =>
      ARTWORKS.map((art) => ({
        artwork: art,
        src: getArtworkPreviewUrl(art),
      })),
    [],
  );

  const visibleItems = useMemo(() => {
    if (category === 'All') return previews;
    return previews.filter((item) => item.artwork.category === category);
  }, [category, previews]);

  const handleSelectPainting = (artwork: Artwork) => {
    onClose();
    if (viewMode === '2d') {
      const el = document.getElementById('exhibition-stage');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      safeSetHash(`#${artwork.id}`);
      return;
    }
    const wp = WAYPOINTS.find((w) => w.id === artwork.waypointId);
    if (wp) {
      window.requestAnimationFrame(() => {
        jumpToScroll(wp.targetScroll, wp.hash);
      });
    }
  };

  const handleSelectSculpture = (sculptureId: string) => {
    setActiveSculptureId(sculptureId);
    onClose();
    if (viewMode === '2d') {
      document.getElementById('heritage-sculptures-archive')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const wp = WAYPOINTS.find((w) => w.id === 'painting-10');
    if (wp) {
      window.requestAnimationFrame(() => {
        jumpToScroll(wp.targetScroll, wp.hash);
      });
    }
  };

  return (
    <ModalShell
      title="Gallery Collection"
      subtitle="Nine landmark Nigerian paintings & reliefs across West, North, and East walls, plus the dedicated Heritage Sculpture Sanctuary with nine traditional sculptures."
      theme="light"
      onClose={onClose}
    >
      <div className="ed-filter-bar" role="tablist" aria-label="Filter gallery works">
        {ARTWORK_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              className={`ed-filter-tab type-ui ${active ? 'ed-filter-tab--active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="gallery-modal-grid">
        {visibleItems.map(({ artwork, src }) => {
          const isCurrent = activePainting === artwork.id;
          return (
            <article
              key={artwork.id}
              className={`gallery-card ${isCurrent ? 'gallery-card--active' : ''}`}
            >
              <div className="gallery-card__media">
                <img
                  src={src}
                  alt={`${artwork.title} by ${artwork.artist} (${artwork.year})`}
                  className="gallery-card__img"
                />
                <span className="ed-art-card__badge type-label">{artwork.category}</span>
                <span className="ed-art-card__num type-label tabular-nums">{artwork.code}</span>
              </div>
              <div className="gallery-card__body">
                <p className="gallery-card__meta type-label">
                  {artwork.roomLabel}
                  {isCurrent ? ' · Viewing now' : ''}
                </p>
                <h3 className="type-h4">{artwork.title}</h3>
                <p className="gallery-card__artist type-body-sm">
                  {artwork.artist} ({artwork.artistOrigin}),{' '}
                  <span className="tabular-nums">{artwork.year}</span>
                </p>
                <p className="gallery-card__meta type-caption tabular-nums">
                  {artwork.medium} · {artwork.dimensionsLabel}
                </p>
                <div className="gallery-card__actions">
                  <Button
                    variant={isCurrent ? 'primary' : 'outline'}
                    size="sm"
                    fullWidth
                    onClick={() => handleSelectPainting(artwork)}
                  >
                    <span>{viewMode === '3d' ? 'Fly camera to artwork' : 'Jump to artwork'}</span>
                    <Icon name="arrowRight" size={16} />
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dedicated 9-Sculpture Traditional Nigerian Heritage Grid */}
      <div className="sculpture-modal-section">
        <div className="sculpture-modal-section__head">
          <p className="ed-eyebrow type-label">ROOM 10 · NIGERIAN TRADITIONAL SCULPTURES SANCTUARY</p>
          <h3 className="type-h3">Nine Heritage Sculptures (Nok, Ife, Benin, Igbo-Ukwu, Ijo &amp; Yoruba)</h3>
        </div>
        <div className="gallery-modal-grid">
          {HERITAGE_SCULPTURES.map((sc) => (
            <article key={sc.id} className="gallery-card">
              <div className="gallery-card__media gallery-card__media--contain">
                <img
                  src={sc.imageSrc}
                  alt={`${sc.title} — ${sc.culture}`}
                  className="gallery-card__img gallery-card__img--contain"
                />
                <span className="ed-art-card__badge type-label">{sc.culture}</span>
                <span className="ed-art-card__num type-label tabular-nums">{sc.code}</span>
              </div>
              <div className="gallery-card__body">
                <p className="gallery-card__meta type-label">{sc.region}</p>
                <h4 className="type-h4">{sc.title}</h4>
                <p className="gallery-card__meta type-caption tabular-nums">
                  {sc.era} · {sc.material}
                </p>
                <div className="gallery-card__actions">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => handleSelectSculpture(sc.id)}
                  >
                    <span>{viewMode === '3d' ? 'Inspect vitrine in 3D' : 'Read sculpture history'}</span>
                    <Icon name="arrowRight" size={16} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <aside className="ed-verification-note" aria-label="Curatorial archive verification notice">
        <Icon name="info" size={16} />
        <p className="type-caption">{MUSEUM_INFO.verificationNote}</p>
      </aside>
    </ModalShell>
  );
}

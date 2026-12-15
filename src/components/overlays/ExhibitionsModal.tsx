import { useMemo } from 'react';
import { ARTWORK_MAP } from '../../data/artworks';
import { EXHIBITIONS, PROGRAMME_EVENTS } from '../../data/museum';
import { WAYPOINTS } from '../../data/waypoints';
import { getArtworkPreviewUrl } from '../../scene/textures/paintingTextures';
import { useMuseumStore } from '../../store/useMuseumStore';
import { Button } from '../Button';
import { Icon } from '../Icons';
import { ModalShell } from './ModalShell';
import { safeSetHash } from '../../utils/urlHash';

interface ExhibitionsModalProps {
  onClose: () => void;
}

export function ExhibitionsModal({ onClose }: ExhibitionsModalProps) {
  const viewMode = useMuseumStore((s) => s.viewMode);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);

  const previews = useMemo(() => {
    const map: Record<string, string> = {};
    for (const ex of EXHIBITIONS) {
      const art = ARTWORK_MAP[ex.featuredArtworkId];
      if (art) map[ex.featuredArtworkId] = getArtworkPreviewUrl(art);
    }
    return map;
  }, []);

  const currentExhibitions = EXHIBITIONS.filter((e) => e.status === 'Current exhibition');
  const upcomingExhibitions = EXHIBITIONS.filter((e) => e.status === 'Upcoming exhibition');
  const flagship = currentExhibitions[0];

  const enterHallAt = (artworkId: string) => {
    onClose();
    if (viewMode === '2d') {
      document.getElementById('exhibition-stage')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const wp = WAYPOINTS.find((w) => w.id === artworkId) ?? WAYPOINTS.find((w) => w.id === 'painting-1');
    if (wp) {
      window.requestAnimationFrame(() => jumpToScroll(wp.targetScroll, wp.hash));
    }
  };

  return (
    <ModalShell
      title="Exhibitions & Programmes"
      subtitle="Curatorial exhibitions, Nigerian contemporary showcases, and evening talks at Alder Lagos."
      theme="light"
      onClose={onClose}
    >
      {/* Flagship Exhibition Editorial Feature Banner */}
      <article className="ex-flagship">
        <div className="ex-flagship__media">
          <img
            src={previews[flagship.featuredArtworkId]}
            alt={flagship.title}
          />
          <span className="ed-exhibition-card__tag type-label">{flagship.tag}</span>
        </div>

        <div className="ex-flagship__copy">
          <p className="type-label tone-active">{flagship.status}</p>
          <h3 className="type-h2">{flagship.title}</h3>
          <p className="type-caption tabular-nums tone-muted">
            {flagship.dates} · {flagship.gallery}
          </p>
          <p className="type-body tone-secondary">{flagship.summary}</p>
          <ul className="ex-highlights">
            {flagship.highlights.map((item) => (
              <li key={item} className="type-body-sm tone-secondary ex-highlights__item">
                <Icon name="check" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="type-caption tone-muted">{flagship.curator}</p>
          <div className="action-row">
            <Button variant="primary" size="md" onClick={() => enterHallAt('painting-1')}>
              <span>Walk the exhibition</span>
              <Icon name="arrowRight" size={16} />
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                setActiveModal('tickets');
                safeSetHash('#tickets');
              }}
            >
              Reserve timed tickets
            </Button>
          </div>
        </div>
      </article>

      {/* Secondary Current & Upcoming Exhibitions Grid */}
      <div className="ex-subgrid">
        {[...currentExhibitions.slice(1), ...upcomingExhibitions].map((ex) => (
          <article key={ex.id} className="ed-exhibition-card">
            <div className="ed-exhibition-card__plate ed-exhibition-card__plate--sm">
              <img src={previews[ex.featuredArtworkId]} alt={ex.title} />
              <span className="ed-exhibition-card__tag type-label">{ex.status}</span>
            </div>
            <div className="ed-exhibition-card__body">
              <p className="type-caption tone-muted tabular-nums">
                {ex.dates} · {ex.gallery}
              </p>
              <h4 className="type-h3">{ex.title}</h4>
              <p className="type-body-sm tone-secondary">{ex.summary}</p>
              <p className="type-caption tone-muted">{ex.curator}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Upcoming Lagos Talks & Workshops */}
      <div className="ex-events-strip">
        <h3 className="type-h3">Upcoming Talks &amp; Workshops</h3>
        <div className="ex-events-grid">
          {PROGRAMME_EVENTS.map((ev) => (
            <div key={ev.id} className="ex-event-mini">
              <p className="ed-eyebrow type-label">{ev.category}</p>
              <h4 className="type-ui">{ev.title}</h4>
              <p className="type-caption tone-muted tabular-nums">{ev.date}</p>
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

import { useMemo, useState } from 'react';
import {
  ARTWORKS,
  ARTWORK_CATEGORIES,
  HERITAGE_SCULPTURES,
  type Artwork,
  type ArtworkCategory,
} from '../../data/artworks';
import {
  EXHIBITIONS,
  MUSEUM_FAQS,
  MUSEUM_INFO,
  PROGRAMME_EVENTS,
  VISITOR_QUOTES,
} from '../../data/museum';
import { WAYPOINTS } from '../../data/waypoints';
import { getArtworkPreviewUrl } from '../../scene/textures/paintingTextures';
import { useMuseumStore } from '../../store/useMuseumStore';
import { Button } from '../Button';
import { Icon } from '../Icons';
import { safeSetHash } from '../../utils/urlHash';

export function Accessible2DView() {
  const webglSupported = useMuseumStore((s) => s.webglSupported);
  const setViewMode = useMuseumStore((s) => s.setViewMode);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);
  const setActiveSculptureId = useMuseumStore((s) => s.setActiveSculptureId);
  const jumpToScroll = useMuseumStore((s) => s.jumpToScroll);

  const [stageIndex, setStageIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'All' | ArtworkCategory>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(MUSEUM_FAQS[0].id);

  const previews = useMemo(() => {
    const map: Record<string, string> = {};
    for (const art of ARTWORKS) {
      map[art.id] = getArtworkPreviewUrl(art);
    }
    return map;
  }, []);

  const filteredArtworks = useMemo(() => {
    if (activeCategory === 'All') return ARTWORKS;
    return ARTWORKS.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  const currentWork = ARTWORKS[stageIndex];
  const prevWork = stageIndex > 0 ? ARTWORKS[stageIndex - 1] : null;
  const nextWork = stageIndex < ARTWORKS.length - 1 ? ARTWORKS[stageIndex + 1] : null;

  const flyTo3DArtwork = (art: Artwork) => {
    if (!webglSupported) return;
    setViewMode('3d');
    const wp = WAYPOINTS.find((w) => w.id === art.waypointId);
    if (wp) {
      window.setTimeout(() => {
        jumpToScroll(wp.targetScroll, wp.hash);
      }, 120);
    }
  };

  const inspectInStage = (art: Artwork) => {
    setStageIndex(art.index - 1);
    document.getElementById('exhibition-stage')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="editorial-2d" data-theme="light">
      {/* 1. ARCHITECTURAL PHOTO HERO (British Museum + Artversnght Light Framing) */}
      <section className="ed-hero" aria-labelledby="ed-hero-title">
        <div className="ed-container">
          <div className="ed-hero__frame">
            <img
              src="/assets/aistudio/image_f7d11c9c.png"
              alt="Alder Lagos brutalist concrete pavilion cantilevered over the reflecting pool at dusk"
              className="ed-hero__photo"
            />
            <div className="ed-hero__scrim" aria-hidden="true" />

            {/* Crisp White Floating Welcome Card (British Museum pattern) */}
            <div className="ed-hero__welcome">
              <p className="ed-eyebrow type-label">VICTORIA ISLAND, LAGOS · FLAGSHIP PAVILION</p>
              <h1 id="ed-hero-title" className="ed-hero__title type-h1">
                Welcome to {MUSEUM_INFO.name}
              </h1>
              <p className="ed-hero__subtitle type-body">
                {MUSEUM_INFO.heroSubtitle}. Walk through nine landmark Nigerian paintings, prints,
                drawings, and textiles, plus a separate Nok Culture terracotta sculpture sanctuary.
              </p>
              <div className="ed-hero__actions">
                {webglSupported && (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setViewMode('3d')}
                  >
                    <Icon name="compass" size={16} />
                    <span>Enter 3D Walkthrough</span>
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setActiveModal('tickets');
                    safeSetHash('#tickets');
                  }}
                >
                  <span>Book Tickets</span>
                  <Icon name="arrowRight" size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Operational Hours & Exhibition Dates Strip */}
          <div className="ed-info-strip">
            <div className="ed-info-strip__lead">
              <h2 className="type-h3">{MUSEUM_INFO.heroTitle}</h2>
              <p className="type-body-sm ed-muted">{MUSEUM_INFO.heroDates}</p>
            </div>
            <div className="ed-info-strip__facts">
              <div className="ed-fact">
                <Icon name="clock" size={16} />
                <span className="type-body-sm">{MUSEUM_INFO.todayHours}</span>
              </div>
              <div className="ed-fact">
                <Icon name="mapPin" size={16} />
                <span className="type-body-sm">
                  {MUSEUM_INFO.addressLine1}, {MUSEUM_INFO.addressLine2}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FRAMED EXHIBITION ROOM STAGE (Bruegel + Framed Selector + Louvre) */}
      <section
        id="exhibition-stage"
        className="ed-stage-section"
        aria-labelledby="stage-heading"
      >
        <div className="ed-container">
          <div className="ed-stage-head">
            <div>
              <p className="ed-eyebrow type-label">MAIN GALLERY HALL &amp; NOK SANCTUARY · INTERACTIVE STAGE</p>
              <h2 id="stage-heading" className="type-h2">
                {MUSEUM_INFO.heroTitle}
              </h2>
            </div>

            <div className="ed-stage-head__right">
              <div className="ed-louvre-counter tabular-nums" aria-label={`Viewing work ${currentWork.index} of ${ARTWORKS.length}`}>
                <span className="ed-louvre-counter__num">{currentWork.code}</span>
                <span className="ed-louvre-counter__bar" aria-hidden="true">|</span>
                <span className="ed-louvre-counter__total">
                  {String(ARTWORKS.length).padStart(2, '0')}
                </span>
              </div>
              {webglSupported && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => flyTo3DArtwork(currentWork)}
                >
                  <Icon name="eye" size={16} />
                  <span>View in 3D Hall</span>
                </Button>
              )}
            </div>
          </div>

          {/* Framed Centerpiece Gallery Wall Stage with Neighboring Works Peeking */}
          <div className="ed-stage-wall">
            <button
              type="button"
              className="ed-stage-arrow ed-stage-arrow--prev"
              disabled={!prevWork}
              aria-label={prevWork ? `Previous artwork: ${prevWork.title}` : 'At first artwork'}
              onClick={() => prevWork && setStageIndex(stageIndex - 1)}
            >
              <Icon name="chevronLeft" size={20} />
            </button>

            <div className="ed-stage-triptych">
              {/* Left Neighbor Preview */}
              <div className="ed-stage-neighbor ed-stage-neighbor--left">
                {prevWork ? (
                  <button
                    type="button"
                    className="ed-stage-neighbor__btn"
                    onClick={() => setStageIndex(stageIndex - 1)}
                    aria-label={`Select previous work: ${prevWork.title}`}
                  >
                    <div className={`ed-frame ed-frame--sm ed-frame--${prevWork.frameFinish}`}>
                      <img src={previews[prevWork.id]} alt={prevWork.title} />
                    </div>
                  </button>
                ) : (
                  <div className="ed-stage-neighbor__spacer" aria-hidden="true" />
                )}
              </div>

              {/* Active Centerpiece Framed Artwork */}
              <figure className="ed-stage-center">
                <div className={`ed-frame ed-frame--lg ed-frame--${currentWork.frameFinish}`}>
                  <img
                    src={previews[currentWork.id]}
                    alt={`${currentWork.title} by ${currentWork.artist}, ${currentWork.year}`}
                  />
                </div>
              </figure>

              {/* Right Neighbor Preview */}
              <div className="ed-stage-neighbor ed-stage-neighbor--right">
                {nextWork ? (
                  <button
                    type="button"
                    className="ed-stage-neighbor__btn"
                    onClick={() => setStageIndex(stageIndex + 1)}
                    aria-label={`Select next work: ${nextWork.title}`}
                  >
                    <div className={`ed-frame ed-frame--sm ed-frame--${nextWork.frameFinish}`}>
                      <img src={previews[nextWork.id]} alt={nextWork.title} />
                    </div>
                  </button>
                ) : (
                  <div className="ed-stage-neighbor__spacer" aria-hidden="true" />
                )}
              </div>
            </div>

            <button
              type="button"
              className="ed-stage-arrow ed-stage-arrow--next"
              disabled={!nextWork}
              aria-label={nextWork ? `Next artwork: ${nextWork.title}` : 'At last artwork'}
              onClick={() => nextWork && setStageIndex(stageIndex + 1)}
            >
              <Icon name="chevronRight" size={20} />
            </button>

            {/* Horizontal Numbered Exhibition Timeline Scrubber (Bruegel pattern) */}
            <div className="ed-stage-timeline" role="tablist" aria-label="Select exhibition artwork">
              {ARTWORKS.map((art, idx) => {
                const selected = idx === stageIndex;
                return (
                  <button
                    key={art.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`ed-stage-timeline__item ${selected ? 'ed-stage-timeline__item--active' : ''}`}
                    onClick={() => setStageIndex(idx)}
                  >
                    <span className="ed-stage-timeline__pin" aria-hidden="true" />
                    <span className="type-label tabular-nums">{art.code}</span>
                    <span className="ed-stage-timeline__name type-caption">{art.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Editorial Wall Plaque beneath Stage */}
          <article id={currentWork.id} className="ed-plaque">
            <div className="ed-plaque__left">
              <p className="ed-eyebrow type-label">
                {currentWork.roomLabel} · {currentWork.category}
              </p>
              <h3 className="type-h2 ed-plaque__title">{currentWork.title}</h3>
              <p className="type-subtitle ed-plaque__artist">
                {currentWork.artist} <span className="ed-muted">({currentWork.artistOrigin})</span> ·{' '}
                <span className="tabular-nums">{currentWork.year}</span>
              </p>
              <p className="type-caption ed-muted tabular-nums ed-plaque__specs">
                {currentWork.medium} · {currentWork.dimensionsLabel}
              </p>
            </div>

            <div className="ed-plaque__right">
              <p className="type-body">{currentWork.description}</p>
              <p className="type-body-sm ed-muted">{currentWork.curatorialNote}</p>
              <p className="type-caption ed-plaque__provenance">{currentWork.provenance}</p>
            </div>
          </article>
        </div>
      </section>

      {/* 3. FILTERABLE NIGERIAN CONTEMPORARY COLLECTION GRID (Artversnght Light Mode) */}
      <section className="ed-collection-section" aria-labelledby="collection-heading">
        <div className="ed-container">
          <div className="ed-section-head">
            <div>
              <p className="ed-eyebrow type-label">PERMANENT &amp; EXHIBITION COLLECTION · 10 LANDMARK WORKS</p>
              <h2 id="collection-heading" className="type-h1">
                From Nok Terracotta to Contemporary Lagos
              </h2>
            </div>
            <p className="type-body-sm ed-muted ed-section-head__note">
              Spanning more than two millennia: nine wall works from Aina Onabolu and Ben Enwonwu
              through Zaria, Nsukka, Osogbo, and contemporary practice, alongside the dedicated Nok
              Culture Terracotta Sculpture Room.
            </p>
          </div>

          <div className="ed-filter-bar" role="tablist" aria-label="Filter collection by discipline">
            {ARTWORK_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ed-filter-tab type-ui ${active ? 'ed-filter-tab--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="ed-artwork-grid">
            {filteredArtworks.map((art) => (
              <article key={art.id} className="ed-art-card">
                <button
                  type="button"
                  className="ed-art-card__media-btn"
                  onClick={() => inspectInStage(art)}
                  aria-label={`Inspect ${art.title} by ${art.artist}`}
                >
                  <div className="ed-art-card__media">
                    <img src={previews[art.id]} alt={`${art.title} by ${art.artist}`} />
                    <span className="ed-art-card__badge type-label">{art.category}</span>
                    <span className="ed-art-card__num type-label tabular-nums">{art.code}</span>
                  </div>
                </button>

                <div className="ed-art-card__body">
                  <h3 className="type-h4 ed-art-card__title">{art.title}</h3>
                  <p className="type-body-sm ed-muted">
                    {art.artist} · <span className="tabular-nums">{art.year}</span>
                  </p>
                  <p className="type-caption ed-muted ed-art-card__medium">
                    {art.medium}
                  </p>
                  <div className="ed-art-card__actions">
                    <button
                      type="button"
                      className="ed-text-link type-ui"
                      onClick={() => inspectInStage(art)}
                    >
                      <span>Inspect work</span>
                      <Icon name="arrowUpRight" size={16} />
                    </button>
                    {webglSupported && (
                      <button
                        type="button"
                        className="ed-text-link ed-text-link--accent type-ui"
                        onClick={() => flyTo3DArtwork(art)}
                      >
                        <span>Fly in 3D</span>
                        <Icon name="arrowRight" size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="ed-verification-note" aria-label="Curatorial archive verification notice">
            <Icon name="info" size={16} />
            <p className="type-caption">{MUSEUM_INFO.verificationNote}</p>
          </aside>
        </div>
      </section>

      {/* 3B. NIGERIAN TRADITIONAL SCULPTURES SANCTUARY ARCHIVE (All 9 Heritage Works) */}
      <section
        id="heritage-sculptures-archive"
        className="ed-sculptures-section"
        aria-labelledby="sculptures-archive-heading"
      >
        <div className="ed-container">
          <div className="ed-section-head">
            <div>
              <p className="ed-eyebrow type-label">
                ROOM 10 · NIGERIAN TRADITIONAL ARTS SANCTUARY
              </p>
              <h2 id="sculptures-archive-heading" className="type-h1">
                Nok, Ife, Benin, Igbo-Ukwu, Ijo &amp; Yoruba Sculptures
              </h2>
            </div>
            <p className="type-body-sm ed-muted ed-section-head__note">
              Africa’s oldest figurative sculpture traditions outside Egypt—spanning Northern Nok
              terracotta, Western Ife bronzes and Benin royal brass &amp; ivory, Eastern Igbo-Ukwu
              roped bronze vessels, Niger Delta Ijo spirit carvings, and Yoruba Agere Ifa.
            </p>
          </div>

          <div className="ed-artwork-grid">
            {HERITAGE_SCULPTURES.map((sc) => (
              <article key={sc.id} className="ed-art-card">
                <div className="ed-art-card__media ed-art-card__media--contain">
                  <img src={sc.imageSrc} alt={`${sc.title} — ${sc.culture}`} />
                  <span className="ed-art-card__badge type-label">{sc.culture}</span>
                  <span className="ed-art-card__num type-label tabular-nums">{sc.code}</span>
                </div>
                <div className="ed-art-card__body">
                  <h3 className="type-h4 ed-art-card__title">{sc.title}</h3>
                  <p className="type-caption ed-muted tabular-nums">
                    {sc.region} · {sc.era}
                  </p>
                  <p className="type-body-sm ed-muted">{sc.summary}</p>
                  <p className="type-caption ed-muted ed-art-card__medium">{sc.history}</p>
                  {webglSupported && (
                    <div className="ed-art-card__actions">
                      <button
                        type="button"
                        className="ed-text-link ed-text-link--accent type-ui"
                        onClick={() => {
                          setActiveSculptureId(sc.id);
                          flyTo3DArtwork(ARTWORKS[9]);
                        }}
                      >
                        <span>Inspect vitrine in 3D Sanctuary</span>
                        <Icon name="arrowRight" size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AT ALDER LAGOS — EXHIBITIONS & PROGRAMMES (Everson + British Museum Light Editorial) */}
      <section className="ed-exhibitions-section" aria-labelledby="exhibitions-heading">
        <div className="ed-container">
          <div className="ed-section-head">
            <div>
              <p className="ed-eyebrow type-label">CURATORIAL PROGRAMME</p>
              <h2 id="exhibitions-heading" className="type-h1">
                At {MUSEUM_INFO.name}
              </h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setActiveModal('exhibitions');
                safeSetHash('#exhibitions');
              }}
            >
              <span>All Exhibitions</span>
              <Icon name="arrowRight" size={16} />
            </Button>
          </div>

          <div className="ed-exhibition-feature-grid">
            {EXHIBITIONS.slice(0, 2).map((ex) => (
              <article key={ex.id} className="ed-exhibition-card">
                <div className="ed-exhibition-card__plate">
                  <img
                    src={previews[ex.featuredArtworkId]}
                    alt={ex.title}
                  />
                  <span className="ed-exhibition-card__tag type-label">{ex.tag}</span>
                </div>
                <div className="ed-exhibition-card__body">
                  <p className="type-caption ed-muted tabular-nums">
                    {ex.dates} · {ex.gallery}
                  </p>
                  <h3 className="type-h3">{ex.title}</h3>
                  <p className="type-body-sm ed-muted">{ex.summary}</p>
                  <p className="type-caption ed-exhibition-card__curator">{ex.curator}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Upcoming Events & Workshops (4-column Everson strip) */}
          <div className="ed-programmes">
            <div className="ed-programmes__head">
              <h3 className="type-h2">Upcoming Talks &amp; Lagos Programmes</h3>
            </div>
            <div className="ed-programmes__grid">
              {PROGRAMME_EVENTS.map((ev) => (
                <article key={ev.id} className="ed-event-card">
                  <div className="ed-event-card__thumb">
                    <img src={previews[ev.artworkId]} alt={ev.title} />
                  </div>
                  <div className="ed-event-card__body">
                    <p className="ed-eyebrow type-label">{ev.category}</p>
                    <h4 className="type-h4 ed-event-card__title">{ev.title}</h4>
                    <p className="type-caption ed-muted tabular-nums">{ev.date}</p>
                    <p className="type-body-sm ed-muted">{ev.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. VISITOR VOICES & FAQ ACCORDION (Artversnght Crisp Light Bands) */}
      <section className="ed-voices-section" aria-labelledby="voices-heading">
        <div className="ed-container">
          <div className="ed-section-head">
            <div>
              <p className="ed-eyebrow type-label">VISITOR PERSPECTIVES</p>
              <h2 id="voices-heading" className="type-h2">
                Reflections from the Gallery Floor
              </h2>
            </div>
          </div>

          <div className="ed-quotes-grid">
            {VISITOR_QUOTES.map((q) => (
              <blockquote key={q.id} className="ed-quote-card">
                <div className="ed-quote-card__head">
                  <div>
                    <p className="type-ui">{q.name}</p>
                    <p className="type-caption ed-muted">{q.role}</p>
                  </div>
                  <Icon name="arrowUpRight" size={16} />
                </div>
                <p className="type-body ed-quote-card__text">“{q.quote}”</p>
                <p className="type-caption ed-muted tabular-nums">{q.date}</p>
              </blockquote>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="ed-faq-layout">
            <div>
              <p className="ed-eyebrow type-label">VISITOR INFORMATION</p>
              <h2 className="type-h2">Frequently Asked Questions</h2>
              <p className="type-body-sm ed-muted ed-faq-lead">
                Everything you need for exploring the 3D museum hall, attending Lagos Dusk Sessions,
                or planning an in-person visit to Victoria Island.
              </p>
            </div>

            <div className="ed-faq-list">
              {MUSEUM_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="ed-faq-item">
                    <button
                      type="button"
                      className="ed-faq-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    >
                      <span className="type-h4">{item.question}</span>
                      <Icon name={isOpen ? 'minus' : 'plus'} size={20} />
                    </button>
                    {isOpen && (
                      <div className="ed-faq-item__panel">
                        <p className="type-body-sm ed-muted">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. MUSEUM EDITORIAL FOOTER (Everson + British Museum Structure) */}
      <footer className="ed-footer">
        <div className="ed-container">
          <div className="ed-footer__grid">
            <div className="ed-footer__brand">
              <p className="type-h3">{MUSEUM_INFO.fullName}</p>
              <p className="type-body-sm ed-muted">
                {MUSEUM_INFO.addressLine1}
                <br />
                {MUSEUM_INFO.addressLine2}
              </p>
              <p className="type-caption ed-muted tabular-nums">
                {MUSEUM_INFO.phone} · {MUSEUM_INFO.email}
              </p>
            </div>

            <div>
              <h3 className="ed-footer__col-title type-label">OPENING HOURS</h3>
              <dl className="ed-footer__hours">
                {MUSEUM_INFO.hours.map((h) => (
                  <div key={h.days} className="ed-footer__hour-row">
                    <dt className="type-caption ed-muted">{h.days}</dt>
                    <dd className="type-caption tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="ed-footer__col-title type-label">ACCESSIBILITY &amp; VISIT</h3>
              <ul className="ed-footer__links">
                {MUSEUM_INFO.accessibility.map((line) => (
                  <li key={line} className="type-caption ed-muted">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="ed-footer__cta">
              <h3 className="ed-footer__col-title type-label">PLAN YOUR VISIT</h3>
              <div className="ed-footer__btns">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setActiveModal('tickets');
                    safeSetHash('#tickets');
                  }}
                >
                  Book Timed Tickets
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setActiveModal('visit');
                    safeSetHash('#visit');
                  }}
                >
                  Directions &amp; Hours
                </Button>
              </div>
            </div>
          </div>

          <div className="ed-footer__bottom">
            <p className="type-caption ed-muted">{MUSEUM_INFO.credits}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

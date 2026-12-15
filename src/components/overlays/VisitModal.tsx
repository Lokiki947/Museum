import { MUSEUM_INFO } from '../../data/museum';
import { useMuseumStore } from '../../store/useMuseumStore';
import { Button } from '../Button';
import { ModalShell } from './ModalShell';
import { safeSetHash } from '../../utils/urlHash';

interface VisitModalProps {
  onClose: () => void;
}

/**
 * Light-theme Visit modal for high-clarity daytime logistics (hours, address, transit, access).
 */
export function VisitModal({ onClose }: VisitModalProps) {
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);

  return (
    <ModalShell
      title="Visit"
      subtitle="Hours, architectural access, and arrival notes for Alder Lagos — Victoria Island."
      theme="light"
      onClose={onClose}
    >
      <div className="grid-12">
        <section className="surface-card col-span-6" aria-labelledby="visit-hours-heading">
          <h3 id="visit-hours-heading" className="type-h3">
            Opening hours
          </h3>
          <dl className="definition-list">
            {MUSEUM_INFO.hours.map((row) => (
              <div key={row.days} className="definition-row">
                <dt className="type-body-sm">{row.days}</dt>
                <dd className="type-ui tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
          <p className="type-body-sm tone-secondary">
            Last gallery entry is 45 minutes prior to closing. Thursday evening Dusk Hours highlight
            the exterior cantilever soffit and twilight gallery lighting.
          </p>
          <div className="action-row">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setActiveModal('tickets');
                safeSetHash('#tickets');
              }}
            >
              Reserve timed entry
            </Button>
          </div>
        </section>

        <section className="surface-card col-span-6" aria-labelledby="visit-location-heading">
          <h3 id="visit-location-heading" className="type-h3">
            Location & arrival
          </h3>
          <address className="address-block">
            <span className="type-h4">{MUSEUM_INFO.fullName}</span>
            <span className="type-body-sm tone-secondary">
              {MUSEUM_INFO.addressLine1}, {MUSEUM_INFO.addressLine2}
            </span>
            <span className="type-caption tabular-nums tone-muted">
              {MUSEUM_INFO.phone} · {MUSEUM_INFO.email}
            </span>
          </address>

          <dl className="definition-list">
            {MUSEUM_INFO.transit.map((item) => (
              <div key={item.label} className="definition-row">
                <dt className="type-ui">{item.label}</dt>
                <dd className="type-body-sm">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="surface-card col-span-12" aria-labelledby="visit-access-heading">
          <h3 id="visit-access-heading" className="type-h3">
            Step-free & sensory accessibility
          </h3>
          <ul className="stack-sm">
            {MUSEUM_INFO.accessibility.map((line) => (
              <li key={line} className="type-body-sm tone-secondary">
                {line}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </ModalShell>
  );
}

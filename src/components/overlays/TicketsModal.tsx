import { useState, type FormEvent } from 'react';
import { formatNaira, TICKET_DATES, TICKET_SLOTS, TICKET_TIERS } from '../../data/museum';
import { Button } from '../Button';
import { Icon } from '../Icons';
import { ModalShell } from './ModalShell';

interface TicketsModalProps {
  onClose: () => void;
}

/**
 * Light-theme Timed Entry Tickets modal with date/time slots, 44px visitor steppers,
 * Naira pricing, visible labels, inline validation, and reservation confirmation.
 */
export function TicketsModal({ onClose }: TicketsModalProps) {
  const [selectedDate, setSelectedDate] = useState(TICKET_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState('18:00');
  const [quantities, setQuantities] = useState<Record<string, number>>({
    adult: 1,
    student: 0,
    member: 0,
  });
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const totalVisitors = Object.values(quantities).reduce((sum, n) => sum + n, 0);
  const totalCost = TICKET_TIERS.reduce(
    (sum, tier) => sum + tier.price * (quantities[tier.id] ?? 0),
    0,
  );

  const dateLabel = TICKET_DATES.find((d) => d.id === selectedDate)?.label ?? selectedDate;
  const slotLabel = TICKET_SLOTS.find((s) => s.id === selectedSlot)?.label ?? selectedSlot;

  const updateQty = (tierId: string, delta: number) => {
    setError(null);
    setQuantities((prev) => ({
      ...prev,
      [tierId]: Math.max(0, Math.min(8, (prev[tierId] ?? 0) + delta)),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (totalVisitors === 0) {
      setError('Select at least one visitor ticket to reserve a timed entry window.');
      return;
    }
    if (!visitorName.trim()) {
      setError('Enter the primary visitor name for the timed entry pass.');
      return;
    }
    if (!visitorEmail.includes('@') || !visitorEmail.includes('.')) {
      setError('Enter a valid email address so your entry reference can be formatted.');
      return;
    }

    setError(null);
    const code = `ALG-${selectedDate.slice(-2)}${selectedSlot.replace(':', '')}-${Math.floor(
      1000 + Math.random() * 9000,
    )}`;
    setConfirmationCode(code);
  };

  return (
    <ModalShell
      title="Timed Entry Tickets"
      subtitle="Reserve an unhurried timed entry window for Luminous Lagos: Cloth, Bronze & Horizon."
      theme="light"
      onClose={onClose}
    >
      <form className="grid-12" onSubmit={handleSubmit} noValidate>
        <div className="surface-card col-span-7">
          <div className="ticket-section">
            <h3 className="type-h4">Select date</h3>
            <div className="ticket-option-grid" role="group" aria-label="Visit date">
              {TICKET_DATES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`ticket-option-btn type-ui tabular-nums ${
                    selectedDate === d.id ? 'ticket-option-btn--selected' : ''
                  }`}
                  aria-pressed={selectedDate === d.id}
                  onClick={() => {
                    setSelectedDate(d.id);
                    setConfirmationCode(null);
                  }}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ticket-section">
            <h3 className="type-h4">Entry window</h3>
            <div className="ticket-option-grid" role="group" aria-label="Entry time window">
              {TICKET_SLOTS.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  className={`ticket-option-btn type-ui tabular-nums ${
                    selectedSlot === slot.id ? 'ticket-option-btn--selected' : ''
                  }`}
                  aria-pressed={selectedSlot === slot.id}
                  onClick={() => {
                    setSelectedSlot(slot.id);
                    setConfirmationCode(null);
                  }}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ticket-section">
            <h3 className="type-h4">Visitors</h3>
            <div>
              {TICKET_TIERS.map((tier) => {
                const qty = quantities[tier.id] ?? 0;
                return (
                  <div key={tier.id} className="ticket-stepper-row">
                    <div>
                      <div className="type-ui">
                        {tier.label} ·{' '}
                        <span className="tabular-nums">{formatNaira(tier.price)}</span>
                      </div>
                      <div className="type-caption tone-muted">{tier.note}</div>
                    </div>
                    <div className="ticket-stepper-controls">
                      <Button
                        variant="outline"
                        iconOnly
                        disabled={qty <= 0}
                        aria-label={`Decrease ${tier.label} quantity`}
                        onClick={() => updateQty(tier.id, -1)}
                      >
                        <Icon name="minus" size={16} />
                      </Button>
                      <span className="ticket-stepper-qty type-ui tabular-nums" aria-live="polite">
                        {qty}
                      </span>
                      <Button
                        variant="outline"
                        iconOnly
                        disabled={qty >= 8}
                        aria-label={`Increase ${tier.label} quantity`}
                        onClick={() => updateQty(tier.id, 1)}
                      >
                        <Icon name="plus" size={16} />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ticket-section">
            <h3 className="type-h4">Visitor details</h3>
            <div className="grid-12">
              <div className="form-field col-span-6">
                <label htmlFor="ticket-name" className="type-ui">
                  Full name
                </label>
                <input
                  id="ticket-name"
                  type="text"
                  className="form-input"
                  value={visitorName}
                  onChange={(e) => {
                    setVisitorName(e.target.value);
                    setError(null);
                  }}
                  placeholder="Adaeze Okafor"
                  autoComplete="name"
                />
              </div>
              <div className="form-field col-span-6">
                <label htmlFor="ticket-email" className="type-ui">
                  Email address
                </label>
                <input
                  id="ticket-email"
                  type="email"
                  className="form-input"
                  value={visitorEmail}
                  onChange={(e) => {
                    setVisitorEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="adaeze@example.ng"
                  autoComplete="email"
                />
              </div>
            </div>
          </div>
        </div>

        <aside className="surface-card col-span-5" aria-label="Reservation summary">
          <h3 className="type-h3">Reservation summary</h3>
          <dl className="definition-list">
            <div className="definition-row">
              <dt className="type-body-sm">Date</dt>
              <dd className="type-ui tabular-nums">{dateLabel}</dd>
            </div>
            <div className="definition-row">
              <dt className="type-body-sm">Entry window</dt>
              <dd className="type-ui tabular-nums">{slotLabel}</dd>
            </div>
            {TICKET_TIERS.map((tier) => {
              const qty = quantities[tier.id] ?? 0;
              if (qty === 0) return null;
              return (
                <div key={tier.id} className="definition-row">
                  <dt className="type-body-sm">
                    {tier.label} × {qty}
                  </dt>
                  <dd className="type-ui tabular-nums">{formatNaira(tier.price * qty)}</dd>
                </div>
              );
            })}
            <div className="definition-row">
              <dt className="type-h4">Total</dt>
              <dd className="type-h3 tabular-nums">{formatNaira(totalCost)}</dd>
            </div>
          </dl>

          {error && (
            <div className="form-error type-body-sm" role="alert">
              {error}
            </div>
          )}

          {confirmationCode ? (
            <div className="form-success" role="status" aria-live="polite">
              <div className="inline-icon-row">
                <Icon name="check" size={16} />
                <span className="type-ui">Timed entry reserved</span>
              </div>
              <p className="type-body-sm">
                Pass reference <strong className="tabular-nums">{confirmationCode}</strong> held for{' '}
                {visitorName} ({totalVisitors} {totalVisitors === 1 ? 'visitor' : 'visitors'}) on{' '}
                {dateLabel} at {slotLabel}.
              </p>
              <p className="type-caption">
                Present this reference at the East Lobby reception desk upon arrival on Victoria
                Island. No online charge was collected.
              </p>
            </div>
          ) : (
            <Button type="submit" variant="primary" size="lg" fullWidth>
              Reserve timed entry
            </Button>
          )}
        </aside>
      </form>
    </ModalShell>
  );
}

import { MUSEUM_INFO } from '../../data/museum';
import { ModalShell } from './ModalShell';

interface SimpleModalProps {
  onClose: () => void;
}

export function ShortcutsModal({ onClose }: SimpleModalProps) {
  const rows = [
    { keys: 'Scroll / Trackpad', action: 'Walk through dusk plaza, lobby, and all 7 artworks' },
    { keys: 'Arrow Down / Right', action: 'Move to the next room or artwork in the gallery circuit' },
    { keys: 'Arrow Up / Left', action: 'Return to the previous room or artwork' },
    { keys: 'G', action: 'Open the Gallery index to jump to any Nigerian contemporary work' },
    { keys: 'V', action: 'Switch between 3D museum hall and Light-Mode 2D Editorial view' },
    { keys: 'Escape', action: 'Close any open panel or menu' },
  ];

  return (
    <ModalShell
      title="Keyboard navigation"
      subtitle="Move through the museum without a mouse or scroll wheel."
      theme="light"
      compact
      onClose={onClose}
    >
      <dl className="definition-list">
        {rows.map((row) => (
          <div key={row.keys} className="definition-row">
            <dt className="type-ui">{row.keys}</dt>
            <dd className="type-body-sm tone-secondary">{row.action}</dd>
          </div>
        ))}
      </dl>
    </ModalShell>
  );
}

export function CreditsModal({ onClose }: SimpleModalProps) {
  return (
    <ModalShell
      title="About & credits"
      subtitle={MUSEUM_INFO.fullName}
      theme="light"
      compact
      onClose={onClose}
    >
      <div className="stack-md">
        <p className="type-body tone-secondary">{MUSEUM_INFO.credits}</p>
        <p className="type-body-sm tone-muted">
          All architectural forms, gallery track lighting, sculptures, and Nigerian contemporary
          artworks are generated procedurally in real time, with direct image swap-in support via
          the artwork registry.
        </p>
      </div>
    </ModalShell>
  );
}

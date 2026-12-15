import { useMuseumStore } from '../store/useMuseumStore';
import { Icon } from './Icons';

export function UtilityBar() {
  const viewMode = useMuseumStore((s) => s.viewMode);
  const activeModal = useMuseumStore((s) => s.activeModal);
  const setActiveModal = useMuseumStore((s) => s.setActiveModal);

  if (activeModal !== null || viewMode === '2d') return null;

  return (
    <div className="utility-bar" data-theme="light" role="region" aria-label="Walkthrough shortcuts and credits">
      <button
        type="button"
        className="utility-bar__btn type-label"
        onClick={() => setActiveModal('shortcuts')}
      >
        <Icon name="keyboard" size={16} />
        <span>Shortcuts</span>
      </button>
      <button
        type="button"
        className="utility-bar__btn type-label"
        onClick={() => setActiveModal('credits')}
      >
        <span>Credits</span>
      </button>
    </div>
  );
}

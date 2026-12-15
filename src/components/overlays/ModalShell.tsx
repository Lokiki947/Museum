import { useEffect, useRef, type ReactNode } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icons';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  theme: 'dark' | 'light';
  compact?: boolean;
  onClose: () => void;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ModalShell({
  title,
  subtitle,
  theme,
  compact = false,
  onClose,
  children,
}: ModalShellProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !sheetRef.current) return;
      const focusables = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleTab);
    return () => {
      window.removeEventListener('keydown', handleTab);
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <div
      className="modal-scrim"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={sheetRef}
        data-theme={theme}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-sheet-title"
        className={`modal-sheet ${compact ? 'modal-sheet--compact' : ''}`}
      >
        <div className="modal-header">
          <div className="modal-header__copy">
            <h2 id="modal-sheet-title" className="type-h1">
              {title}
            </h2>
            {subtitle && <p className="modal-header__subtitle type-subtitle">{subtitle}</p>}
          </div>
          <Button
            ref={closeBtnRef}
            variant="outline"
            iconOnly
            aria-label={`Close ${title}`}
            onClick={onClose}
          >
            <Icon name="close" size={20} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}

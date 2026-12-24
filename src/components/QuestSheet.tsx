import type { ReactNode } from 'react';

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function QuestSheet({ open, title, onClose, children }: Props) {
  if (!open) return null;

  return (
    <>
      {/* Затемнение фона — клик закрывает sheet */}
      <div className="quest-sheet__backdrop" onClick={onClose} />

      <div
        className="quest-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="quest-sheet__handle" />
        <header className="quest-sheet__header">
          <h3>{title}</h3>
          <button
            type="button"
            className="quest-sheet__close"
            onClick={onClose}
            aria-label="Закрыть"
          >
            ✕
          </button>
        </header>
        <div className="quest-sheet__body">{children}</div>
      </div>
    </>
  );
}
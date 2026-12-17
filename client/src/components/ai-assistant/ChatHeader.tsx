import type { Ref } from 'react';
import { Minus, Trash2, X } from 'lucide-react';
import { ASSISTANT_AVATAR_SRC, ASSISTANT_TITLE } from './types';

interface ChatHeaderProps {
  onClear: () => void;
  onMinimize: () => void;
  onClose: () => void;
  closeButtonRef?: Ref<HTMLButtonElement>;
}

export function ChatHeader({
  onClear,
  onMinimize,
  onClose,
  closeButtonRef,
}: ChatHeaderProps) {
  return (
    <header className="flex shrink-0 items-center gap-3 border-b border-border bg-surface-elevated px-4 py-3.5">
      <div className="relative shrink-0">
        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-accent/30 bg-surface-muted">
          <img
            src={ASSISTANT_AVATAR_SRC}
            alt="Sojib AI Assistant"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface-elevated bg-accent"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-sm font-semibold text-primary">
          {ASSISTANT_TITLE}
        </h2>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Online
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear conversation"
          title="Clear conversation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-secondary outline-none transition hover:bg-surface-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onMinimize}
          aria-label="Minimize chat"
          title="Minimize chat"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-secondary outline-none transition hover:bg-surface-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          title="Close chat"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-secondary outline-none transition hover:bg-surface-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

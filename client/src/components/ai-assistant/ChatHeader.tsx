import type { Ref } from 'react';
import { Minus, Sparkles, Trash2, X } from 'lucide-react';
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
    <header className="relative flex shrink-0 items-center gap-3 border-b border-accent/20 bg-gradient-to-r from-[#071529] via-[#0b1f3b] to-[#071529] px-4 py-3.5">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80" />

      <div className="relative shrink-0">
        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-accent/50 bg-surface-muted shadow-[0_0_16px_-4px_rgba(56,189,248,0.6)]">
          <img
            src={ASSISTANT_AVATAR_SRC}
            alt="Sojib AI Assistant"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#071529] bg-emerald-400"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="truncate text-sm font-bold text-primary">
            {ASSISTANT_TITLE}
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-accent">
            <Sparkles className="h-2.5 w-2.5" />
            <span>Gemini</span>
          </span>
        </div>
        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span>Online · Ask anything in EN / বাংলা</span>
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear conversation"
          title="New chat / Clear"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-secondary outline-none transition hover:bg-white/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onMinimize}
          aria-label="Minimize chat"
          title="Minimize chat"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-secondary outline-none transition hover:bg-white/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          title="Close chat"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-secondary outline-none transition hover:bg-red-500/15 hover:text-red-300 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

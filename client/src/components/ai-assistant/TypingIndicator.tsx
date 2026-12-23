import { ASSISTANT_AVATAR_SRC } from './types';

export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2" role="status" aria-label="Sojib AI is thinking">
      <div className="relative mb-1 h-7 w-7 shrink-0 overflow-hidden rounded-full border border-accent/40 bg-surface-muted">
        <img src={ASSISTANT_AVATAR_SRC} alt="" className="h-full w-full object-cover object-top" />
      </div>
      <span className="sr-only">Sojib AI is thinking…</span>
      <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-accent/25 bg-[#0b182c]/90 px-4 py-3 shadow-sm">
        <span className="text-[11px] font-mono text-secondary-muted">Thinking</span>
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-bounce"
              style={{ animationDelay: `${index * 140}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

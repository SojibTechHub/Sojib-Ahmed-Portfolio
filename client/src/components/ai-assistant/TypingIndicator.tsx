export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2" role="status" aria-label="Sojib is typing">
      <span className="sr-only">Sojib is typing…</span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border bg-surface-muted px-4 py-3">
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
  );
}

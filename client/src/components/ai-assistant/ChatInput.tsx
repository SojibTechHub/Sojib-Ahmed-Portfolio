import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Send } from 'lucide-react';
import { MAX_MESSAGE_LENGTH } from './types';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSend, isLoading, disabled = false }: ChatInputProps) {
  const [value, setValue] = useState('');
  const [emptyAttempt, setEmptyAttempt] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const trimmedValue = value.trim();
  const cannotSend = disabled || isLoading;

  useEffect(() => {
    if (isLoading) setEmptyAttempt(false);
  }, [isLoading]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
  }, [value]);

  function submit() {
    if (disabled || isLoading) return;

    if (!trimmedValue) {
      setEmptyAttempt(true);
      return;
    }

    if (trimmedValue.length > MAX_MESSAGE_LENGTH) return;

    setEmptyAttempt(false);
    onSend(trimmedValue);
    setValue('');
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="shrink-0 border-t border-accent/20 bg-[#061020]/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-4">
      <div className="flex items-end gap-2 rounded-2xl border border-border/90 bg-[#0a172b] p-1.5 transition focus-within:border-accent/65 focus-within:ring-2 focus-within:ring-accent/20">
        <label htmlFor="sojib-chat-input" className="sr-only">
          Message Sojib
        </label>
        <textarea
          ref={textareaRef}
          id="sojib-chat-input"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (event.target.value.trim()) setEmptyAttempt(false);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything — projects, code, tech, বাংলা বা English…"
          maxLength={MAX_MESSAGE_LENGTH}
          rows={1}
          disabled={disabled || isLoading}
          className="max-h-32 min-h-[44px] flex-1 resize-none overflow-y-auto bg-transparent px-2.5 py-2.5 text-sm leading-5 text-primary outline-none placeholder:text-secondary-muted disabled:opacity-60"
          aria-describedby="sojib-chat-input-help"
          aria-invalid={emptyAttempt || undefined}
        />
        <button
          type="button"
          onClick={submit}
          disabled={cannotSend}
          aria-label="Send message"
          title="Send message"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-solid text-accent-text outline-none transition hover:bg-accent-solid-hover hover:brightness-110 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-45"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        id="sojib-chat-input-help"
        className="mt-1.5 flex items-center justify-between gap-3 px-1 text-[10px] leading-4 text-secondary-muted"
      >
        {emptyAttempt ? (
          <span className="text-destructive" role="alert">
            Please enter a message.
          </span>
        ) : (
          <span>Enter to send · Shift + Enter for new line</span>
        )}
        <span aria-live="polite">
          {value.length}/{MAX_MESSAGE_LENGTH}
        </span>
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';
import type { ChatMessageData } from './types';

interface ChatMessagesProps {
  messages: ChatMessageData[];
  isLoading: boolean;
  error: string | null;
  children?: React.ReactNode;
}

export function ChatMessages({
  messages,
  isLoading,
  error,
  children,
}: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasUserMessage = messages.some((message) => message.role === 'user');

  useEffect(() => {
    const viewport = scrollRef.current;
    if (!viewport) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    viewport.scrollTo({
      top: hasUserMessage ? viewport.scrollHeight : 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [messages, isLoading, error, hasUserMessage]);

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.07),transparent_50%)] px-4 py-4"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      aria-label="Conversation"
    >
      {children}

      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {isLoading && <TypingIndicator />}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/35 bg-destructive/10 px-3.5 py-3 text-sm leading-5 text-primary"
        >
          {error}
        </div>
      )}
    </div>
  );
}

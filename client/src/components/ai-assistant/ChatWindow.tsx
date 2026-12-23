import { useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { cn } from '../../utils/helpers';
import { ChatHeader } from './ChatHeader';
import { ChatInput } from './ChatInput';
import { ChatMessages } from './ChatMessages';
import { SuggestedQuestions } from './SuggestedQuestions';
import { CHAT_WINDOW_ID } from './types';
import type { ChatMessageData } from './types';

interface ChatWindowProps {
  isOpen: boolean;
  isMinimized: boolean;
  messages: ChatMessageData[];
  isLoading: boolean;
  error: string | null;
  onSend: (message: string) => void;
  onClear: () => void;
  onMinimize: () => void;
  onClose: () => void;
}

export function ChatWindow({
  isOpen,
  isMinimized,
  messages,
  isLoading,
  error,
  onSend,
  onClear,
  onMinimize,
  onClose,
}: ChatWindowProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hasUserMessage = messages.some((message) => message.role === 'user');

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  }

  return (
    <section
      id={CHAT_WINDOW_ID}
      role="dialog"
      aria-modal={false}
      aria-labelledby="sojib-ai-assistant-title"
      aria-hidden={!isOpen}
      onKeyDown={handleKeyDown}
      className={cn(
        'fixed z-[120] flex flex-col overflow-hidden rounded-[22px] border border-accent/30 bg-[#040c18]/[0.98] text-primary shadow-[0_32px_100px_-20px_rgba(2,8,20,0.95),0_0_40px_-15px_rgba(56,189,248,0.22)] ring-1 ring-white/10 transition-[transform,opacity] duration-200 ease-out',
        isOpen
          ? 'translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-95 opacity-0',
        isMinimized
          ? 'inset-x-3 bottom-3 top-auto h-auto sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[400px]'
          : 'inset-x-3 bottom-3 top-auto h-[min(520px,calc(100dvh-88px))] max-h-[calc(100dvh-24px)] sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(560px,calc(100dvh-116px))] sm:max-h-[calc(100dvh-116px)] sm:w-[400px]'
      )}
    >
      <span id="sojib-ai-assistant-title" className="sr-only">
        Sojib AI Assistant
      </span>
      <ChatHeader
        onClear={onClear}
        onMinimize={onMinimize}
        onClose={onClose}
        closeButtonRef={closeButtonRef}
      />

      {!isMinimized && (
        <>
          <ChatMessages messages={messages} isLoading={isLoading} error={error}>
            {!hasUserMessage && (
              <SuggestedQuestions onSelect={(question) => onSend(question)} disabled={isLoading} />
            )}
          </ChatMessages>
          <ChatInput onSend={onSend} isLoading={isLoading} disabled={!isOpen} />
        </>
      )}
    </section>
  );
}

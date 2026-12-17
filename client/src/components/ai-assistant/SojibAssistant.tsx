import { useCallback, useEffect, useRef, useState } from 'react';
import { useProfile } from '../../hooks/useProfile';
import { ChatWindow } from './ChatWindow';
import { FloatingChatButton } from './FloatingChatButton';
import {
  assistantWelcomeMessage,
  generateLocalAssistantReply,
} from '../../utils/assistantKnowledge';
import { MAX_MESSAGE_LENGTH } from './types';
import type { ChatMessageData } from './types';

const RECENT_MESSAGE_COUNT = 12;
const LAUNCHER_WELCOME_KEY = 'sojib-ai-assistant-welcome-seen';
const LAUNCHER_WELCOME_DURATION_MS = 8_000;

function createWelcomeMessage(): ChatMessageData {
  return { id: 'welcome', role: 'assistant', content: assistantWelcomeMessage };
}

function createMessage(role: ChatMessageData['role'], content: string): ChatMessageData {
  return {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
  };
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}

export function SojibAssistant() {
  const { profile } = useProfile();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [messages, setMessages] = useState<ChatMessageData[]>(() => [createWelcomeMessage()]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestInFlightRef = useRef(false);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  useEffect(() => {
    let dismissTimer: number | undefined;

    try {
      if (window.sessionStorage.getItem(LAUNCHER_WELCOME_KEY) === 'true') {
        return;
      }
      window.sessionStorage.setItem(LAUNCHER_WELCOME_KEY, 'true');
    } catch {
      // Ignore storage errors
    }

    setShowWelcome(true);
    dismissTimer = window.setTimeout(() => setShowWelcome(false), LAUNCHER_WELCOME_DURATION_MS);

    return () => {
      if (dismissTimer !== undefined) window.clearTimeout(dismissTimer);
    };
  }, []);

  const sendMessage = useCallback(
    async (rawContent: string) => {
      const content = rawContent.trim();
      if (!content || requestInFlightRef.current) return;

      if (content.length > MAX_MESSAGE_LENGTH) {
        setError(`Please keep your message to ${MAX_MESSAGE_LENGTH} characters or fewer.`);
        return;
      }

      setError(null);
      setIsMinimized(false);

      const userMessage = createMessage('user', content);
      const requestMessages = [...messages, userMessage]
        .map(({ role, content: messageContent }) => ({
          role,
          content: messageContent,
        }))
        .slice(-RECENT_MESSAGE_COUNT);

      setMessages((current) => [...current, userMessage]);
      requestInFlightRef.current = true;
      setIsLoading(true);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const apiBase = import.meta.env.VITE_API_URL || '/api';
        const response = await fetch(`${apiBase}/portfolio-chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: requestMessages }),
          signal: controller.signal,
        });

        const payload: unknown = await response.json().catch(() => null);
        if (controller.signal.aborted) return;

        const reply =
          response.ok &&
          typeof payload === 'object' &&
          payload !== null &&
          'reply' in payload &&
          typeof payload.reply === 'string'
            ? payload.reply.trim()
            : '';

        const fallbackReply = generateLocalAssistantReply(content, profile);
        setMessages((current) => [...current, createMessage('assistant', reply || fallbackReply)]);
      } catch (caughtError) {
        if (controller.signal.aborted || isAbortError(caughtError)) return;
        const fallbackReply = generateLocalAssistantReply(content, profile);
        setMessages((current) => [...current, createMessage('assistant', fallbackReply)]);
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
        requestInFlightRef.current = false;
        setIsLoading(false);
      }
    },
    [messages, profile]
  );

  const clearConversation = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    requestInFlightRef.current = false;
    setMessages([createWelcomeMessage()]);
    setIsLoading(false);
    setError(null);
    setIsMinimized(false);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    setIsMinimized(false);
    launcherRef.current?.focus();
  }, []);

  function toggleChat() {
    setShowWelcome(false);

    if (isOpen) {
      if (isMinimized) {
        setIsMinimized(false);
      } else {
        closeChat();
      }
    } else {
      setIsOpen(true);
      setIsMinimized(false);
      setError(null);
    }
  }

  return (
    <>
      <FloatingChatButton
        ref={launcherRef}
        isOpen={isOpen}
        showWelcome={showWelcome}
        avatarSrc={profile.photo}
        name={profile.name}
        onClick={toggleChat}
      />
      <ChatWindow
        isOpen={isOpen}
        isMinimized={isMinimized}
        messages={messages}
        isLoading={isLoading}
        error={error}
        onSend={(message) => {
          void sendMessage(message);
        }}
        onClear={clearConversation}
        onMinimize={() => setIsMinimized((current) => !current)}
        onClose={closeChat}
      />
    </>
  );
}

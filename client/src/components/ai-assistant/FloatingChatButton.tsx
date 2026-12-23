import { forwardRef } from 'react';
import { Sparkles, X } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { ASSISTANT_AVATAR_SRC, ASSISTANT_NAME, CHAT_WINDOW_ID } from './types';

interface FloatingChatButtonProps {
  isOpen: boolean;
  showWelcome: boolean;
  avatarSrc?: string;
  name?: string;
  onClick: () => void;
}

const launcherStyles = `
@keyframes sojibLauncherFloat {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -4px; }
}
@keyframes sojibLauncherWelcomeIn {
  from { opacity: 0; transform: translateY(6px) scale(.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.sojib-launcher-float { animation: sojibLauncherFloat 4.2s ease-in-out infinite; }
.sojib-launcher-welcome { animation: sojibLauncherWelcomeIn 320ms ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .sojib-launcher-float,
  .sojib-launcher-welcome { animation: none !important; }
}
`;

export const FloatingChatButton = forwardRef<HTMLButtonElement, FloatingChatButtonProps>(
  function FloatingChatButton(
    { isOpen, showWelcome, avatarSrc = ASSISTANT_AVATAR_SRC, name = ASSISTANT_NAME, onClick },
    ref
  ) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: launcherStyles }} />
        <button
          ref={ref}
          type="button"
          onClick={onClick}
          aria-label={isOpen ? 'Close Sojib AI' : 'Chat with Sojib AI'}
          aria-expanded={isOpen}
          aria-controls={CHAT_WINDOW_ID}
          title={isOpen ? 'Close Sojib AI' : 'Ask Sojib AI'}
          className={cn(
            'group sojib-launcher-float fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[120] inline-flex items-center gap-2.5 rounded-full border border-accent/45 bg-[linear-gradient(135deg,rgba(8,21,42,0.96)_0%,rgba(12,30,58,0.96)_100%)] p-1.5 backdrop-blur-xl shadow-[0_14px_40px_-10px_rgba(56,189,248,0.55)] outline-none transition-all duration-300 ease-out',
            'hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_18px_46px_-10px_rgba(56,189,248,0.75)]',
            'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            !isOpen && 'sm:pl-4',
            isOpen && 'hidden sm:inline-flex h-14 w-14 justify-center p-1 border-accent/70'
          )}
        >
          {!isOpen && (
            <span className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-tight text-primary">
                Ask Sojib
              </span>
              <span className="rounded-full bg-[linear-gradient(135deg,#38bdf8_0%,#2563eb_100%)] px-2 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider text-[#031024] shadow-sm">
                AI
              </span>
            </span>
          )}

          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/55 bg-surface-muted p-[2px] shadow-[0_0_16px_-4px_rgba(56,189,248,0.7)]">
            {isOpen ? (
              <X className="h-5 w-5 text-accent" aria-hidden="true" />
            ) : (
              <img
                src={avatarSrc}
                alt={name}
                className="h-full w-full rounded-full object-cover object-top"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#08152a] bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
            />
          </span>

          {!isOpen && showWelcome && (
            <span
              role="tooltip"
              className="sojib-launcher-welcome absolute bottom-full right-0 mb-3 w-max max-w-[min(250px,calc(100vw-40px))] rounded-2xl border border-accent/35 bg-[#071529]/95 px-3.5 py-2.5 text-left text-xs font-medium leading-5 text-primary backdrop-blur-xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]"
            >
              Hi! Ask <span className="text-accent font-semibold">Sojib AI</span> anything 👋
            </span>
          )}
        </button>
      </>
    );
  }
);

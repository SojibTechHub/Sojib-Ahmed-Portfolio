import { forwardRef } from 'react';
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
@keyframes sojibLauncherLabelIn {
  from { opacity: 0; transform: translateX(-8px) scale(.96); }
  to { opacity: 1; transform: translateX(0) scale(1); }
}
@keyframes sojibLauncherWelcomeIn {
  from { opacity: 0; transform: translateY(6px) scale(.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.sojib-launcher-float { animation: sojibLauncherFloat 4s ease-in-out infinite; }
.sojib-launcher-label { animation: sojibLauncherLabelIn 450ms ease-out both; }
.sojib-launcher-welcome { animation: sojibLauncherWelcomeIn 350ms ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .sojib-launcher-float,
  .sojib-launcher-label,
  .sojib-launcher-welcome { animation: none !important; }
}
`;

export const FloatingChatButton = forwardRef<HTMLButtonElement, FloatingChatButtonProps>(
  function FloatingChatButton({ isOpen, showWelcome, avatarSrc = ASSISTANT_AVATAR_SRC, name = ASSISTANT_NAME, onClick }, ref) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: launcherStyles }} />
        <button
          ref={ref}
          type="button"
          onClick={onClick}
          aria-label="Chat with Sojib"
          aria-expanded={isOpen}
          aria-controls={CHAT_WINDOW_ID}
          title="Ask Sojib"
          className={cn(
            'group sojib-launcher-float fixed bottom-5 right-5 z-[120] flex h-[58px] w-[58px] items-center justify-center rounded-full border border-accent/40 bg-surface-elevated p-1 shadow-glow-lg outline-none transition-[transform,box-shadow,border-color] duration-300 ease-out',
            'hover:scale-[1.04] hover:rotate-[2deg] hover:border-accent/75 hover:shadow-[0_14px_45px_-12px_rgb(var(--accent)/0.65)]',
            'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            'motion-reduce:transition-none',
            isOpen && 'hidden sm:flex border-accent/70'
          )}
        >
          <span className="relative h-[50px] w-[50px] overflow-hidden rounded-full bg-surface-muted">
            <img
              src={avatarSrc}
              alt={name}
              className="h-full w-full object-cover object-top"
            />
          </span>

          <span
            aria-hidden="true"
            className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.8)]"
          />

          {!isOpen && (
            <span
              aria-hidden="true"
              className="sojib-launcher-label absolute bottom-1 right-full mr-3 hidden items-center gap-1.5 rounded-full border border-accent/30 bg-surface px-3 py-2 text-xs font-semibold text-primary shadow-glow sm:flex"
            >
              <span>Ask Sojib</span>
              <span className="rounded-full bg-accent-solid px-1.5 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wide text-accent-text">
                AI
              </span>
            </span>
          )}

          {!isOpen && showWelcome && (
            <span
              role="tooltip"
              className="sojib-launcher-welcome absolute bottom-full right-0 mb-3 w-max max-w-[min(240px,calc(100vw-48px))] rounded-2xl border border-accent/30 bg-surface px-3.5 py-2.5 text-left text-xs font-medium leading-5 text-primary shadow-glow-lg"
            >
              Hi! I&apos;m Sojib 👋 Need help?
            </span>
          )}
        </button>
      </>
    );
  }
);

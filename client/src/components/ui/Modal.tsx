import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg';
}

const modalSizeClasses: Record<string, string> = {
  sm: 'max-w-xl',
  md: 'max-w-3xl',
  lg: 'max-w-4xl',
};

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title, size = 'md' }) => {
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[150] flex items-center justify-center p-2.5 sm:p-4 animate-[fadeIn_160ms_ease-out]"
    >
      <div className="absolute inset-0 bg-[#02060d]/85" onClick={onClose} />
      <div
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className={`relative w-full ${modalSizeClasses[size]} max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-2xl animate-[modalPop_180ms_cubic-bezier(0.22,0.68,0.35,1)]`}
      >
        <div className="shrink-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 sm:px-6">
          <h2 className="truncate text-base sm:text-xl font-display font-bold text-primary">
            {title || 'Details'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-surface-muted text-secondary hover:border-accent/50 hover:text-primary transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div
          ref={scrollBodyRef}
          style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
          className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

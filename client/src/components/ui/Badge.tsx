import { cn } from '../../utils/helpers';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'accent' | 'success' | 'warning' | 'default' | 'outline' | 'muted';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  const variants = {
    default: 'border-transparent bg-primary text-background',
    accent: 'border-accent/30 bg-accent-subtle text-accent',
    outline: 'border-border bg-transparent text-secondary',
    muted: 'border-transparent bg-surface-muted text-secondary',
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    warning: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  };

  return (
    <span
      className={cn(
        'inline-flex w-fit max-w-full items-center gap-1.5 whitespace-normal break-words text-left rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-4 transition-colors',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

import { cn } from '../../utils/helpers';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className, glass, hover, onClick }) => {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 border border-border transition-[transform,border-color,box-shadow] duration-200',
        glass ? 'glass' : 'bg-surface',
        hover && 'cursor-pointer hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-glow',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

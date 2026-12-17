import { motion } from 'framer-motion';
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
    <motion.div
      whileHover={hover ? { y: -2 } : undefined}
      className={cn(
        'rounded-2xl p-6 border border-border transition-colors duration-300',
        glass ? 'glass' : 'bg-surface',
        hover && 'cursor-pointer hover:border-accent/40 hover:shadow-glow',
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

import React from 'react';
import { cn } from '../../utils/helpers';

interface StackingSectionProps {
  index: number;
  className?: string;
  children: React.ReactNode;
}

export function StackingSection({ index, className, children }: StackingSectionProps) {
  return (
    <div
      data-stack-panel
      className={cn('w-full bg-background', index > 1 && 'offscreen-section', className)}
    >
      {children}
    </div>
  );
}

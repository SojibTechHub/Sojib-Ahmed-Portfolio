import React from 'react';
import { cn } from '../../utils/helpers';

interface StackingSectionProps {
  index: number;
  className?: string;
  children: React.ReactNode;
}

export function StackingSection({ className, children }: StackingSectionProps) {
  return (
    <div data-stack-panel className={cn('w-full bg-background', className)}>
      {children}
    </div>
  );
}

import React from 'react';
import { cn } from '../../utils/cn';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverElevation?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, hoverElevation = true }) => {
  return (
    <div
      className={cn(
        'bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft transition-all duration-300',
        hoverElevation && 'hover:shadow-soft-lg hover:-translate-y-1.5 hover:border-sky-200/60',
        className
      )}
    >
      {children}
    </div>
  );
};


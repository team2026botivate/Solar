import React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className }) => {
  const variants = {
    primary: 'bg-sky-100/80 text-[#1E3A8A] border border-sky-200',
    secondary: 'bg-indigo-100/80 text-[#2563EB] border border-indigo-200',
    accent: 'bg-amber-100 text-amber-900 border border-amber-300',
    neutral: 'bg-slate-100 text-slate-700 border border-slate-200'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};


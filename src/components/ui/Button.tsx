import React, { useState } from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'right',
  className,
  onClick,
  ...props
}) => {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    if (onClick) onClick(e);
  };

  const baseStyles = 'relative overflow-hidden inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-300 rounded-2xl focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary: 'bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-[#2563EB] hover:bg-[#147558] text-white shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 active:translate-y-0',
    accent: 'bg-[#F59E0B] hover:bg-[#d99f00] text-slate-950 font-bold shadow-gold hover:-translate-y-0.5 active:translate-y-0',
    outline: 'border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white',
    ghost: 'text-[#1E3A8A] hover:bg-sky-50/70'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5'
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      onClick={handleRipple}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="inline-block">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-block transition-transform group-hover:translate-x-1">{icon}</span>}

      {/* Ripple Animation Element */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: 'translate(-50%, -50%) scale(0)'
          }}
          className="absolute w-24 h-24 bg-white/30 rounded-full animate-ping pointer-events-none"
        />
      ))}
    </button>
  );
};


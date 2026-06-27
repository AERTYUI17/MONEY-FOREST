import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'accent' | 'gray' | 'danger' | 'success';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'brand',
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide font-display',
        variant === 'brand' && 'bg-brand-mint text-brand-forest border border-brand-green/20',
        variant === 'accent' && 'bg-accent-sky/15 text-accent-purple',
        variant === 'gray' && 'bg-gray-100 text-gray-600',
        variant === 'danger' && 'bg-red-50 text-red-600 border border-red-100',
        variant === 'success' && 'bg-brand-mint text-brand-forest border border-brand-green/20',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

import React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-display font-bold transition-all focus:outline-none cursor-pointer',
        // Variants
        variant === 'primary' && 'bg-brand-green text-white rounded-full hover:scale-[1.03] active:scale-[0.97] shadow-brand hover:bg-brand-forest disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'secondary' && 'bg-white border-2 border-brand-green text-brand-green rounded-full hover:scale-[1.03] active:scale-[0.97] disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'ghost' && 'text-gray-600 hover:text-black hover:bg-gray-100 rounded-full disabled:opacity-50 disabled:cursor-not-allowed',
        
        // Sizes
        size === 'sm' && 'h-10 px-5 text-sm',
        size === 'md' && 'h-14 px-8 text-base',
        size === 'lg' && 'h-16 px-10 text-lg',
        className
      )}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin -ml-1 mr-3 h-5 w-5 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : null}
      {children}
    </button>
  );
};

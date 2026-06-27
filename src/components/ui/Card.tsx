import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverable = false,
  ...props
}) => {
  return (
    <div
      className={cn(
        'rounded-[24px] border border-gray-100 bg-white p-6 shadow-soft transition-all duration-300',
        hoverable && 'hover:shadow-[0_8px_32px_rgba(0,207,49,0.12)] hover:border-brand-green/20 hover:scale-[1.01]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

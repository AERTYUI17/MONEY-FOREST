import React from 'react';
import { Card } from '../ui/Card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string; // e.g. '+12%' or '-4%'
  accentColor?: string; // hex code or color class
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  accentColor = '#00CF31'
}) => {
  const isPositive = trend ? trend.startsWith('+') : true;

  return (
    <Card 
      className="relative overflow-hidden pl-7 transition-all duration-300"
      hoverable
    >
      {/* Accent Bar Left */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-2.5" 
        style={{ backgroundColor: accentColor }}
      />

      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider mb-1.5">
            {title}
          </p>
          <h3 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight leading-none mb-2">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-gray-500 font-medium">
              {subtitle}
            </p>
          )}
        </div>

        {trend && (
          <span 
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-mono',
              isPositive 
                ? 'bg-brand-mint text-brand-forest border border-brand-green/10' 
                : 'bg-red-50 text-red-600 border border-red-100'
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {trend}
          </span>
        )}
      </div>
    </Card>
  );
};

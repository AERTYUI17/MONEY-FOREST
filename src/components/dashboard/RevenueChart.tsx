import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { formatDZD } from '../../lib/utils';

interface RevenueChartProps {
  data: Array<{
    date: string;
    Revenue: number;
    Sales: number;
  }>;
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  return (
    <div className="w-full h-80 bg-white rounded-[24px] border border-gray-100 p-5 shadow-soft">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-display font-bold text-gray-900 leading-none">
            Revenus de la semaine
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Évolution de vos revenus en DA sur les 7 derniers jours
          </p>
        </div>
      </div>

      <div className="w-full h-60">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00CF31" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#00CF31" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
              vertical={false} 
              stroke="#F0F0F0" 
            />
            
            <XAxis 
              dataKey="date" 
              tickLine={false}
              axisLine={false}
              stroke="#888888"
              fontSize={11}
              dy={10}
            />
            
            <YAxis 
              tickLine={false}
              axisLine={false}
              stroke="#888888"
              fontSize={11}
              tickFormatter={(value) => `${value.toLocaleString()} DA`}
              dx={-5}
            />
            
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #E5E7EB', 
                borderRadius: '16px', 
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
              }}
              labelStyle={{ fontFamily: 'var(--font-display)', fontWeight: 'bold', color: '#111827' }}
              formatter={(value: any) => [formatDZD(Number(value)), 'Revenus']}
            />
            
            <Area 
              type="monotone" 
              dataKey="Revenue" 
              stroke="#00CF31" 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

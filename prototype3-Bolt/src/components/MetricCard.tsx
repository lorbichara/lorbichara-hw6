import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  trend = 'neutral',
  icon
}) => {
  const trendColors = {
    positive: 'text-emerald-600 bg-emerald-50',
    negative: 'text-rose-600 bg-rose-50',
    neutral: 'text-slate-600 bg-slate-50'
  };

  const getTrendIcon = () => {
    if (trend === 'positive') return <TrendingUp className="w-4 h-4" />;
    if (trend === 'negative') return <TrendingDown className="w-4 h-4" />;
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-600">{title}</h3>
        {icon && (
          <div className={`p-2 rounded-lg ${trendColors[trend]}`}>
            {icon}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold text-slate-900">{value}</p>
        {subtitle && (
          <div className="flex items-center gap-1">
            {getTrendIcon()}
            <p className={`text-sm font-medium ${trendColors[trend].split(' ')[0]}`}>
              {subtitle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

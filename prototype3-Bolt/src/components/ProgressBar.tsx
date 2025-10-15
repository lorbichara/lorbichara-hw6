import React from 'react';

interface ProgressBarProps {
  current: number;
  target: number;
  label: string;
  color?: 'emerald' | 'blue' | 'amber';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  target,
  label,
  color = 'emerald'
}) => {
  const percentage = Math.min((current / target) * 100, 100);

  const colorClasses = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500'
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-sm text-slate-600">
          ${current.toLocaleString()} / ${target.toLocaleString()}
        </span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full ${colorClasses[color]} transition-all duration-500 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-slate-500 text-right">{percentage.toFixed(1)}% complete</p>
    </div>
  );
};

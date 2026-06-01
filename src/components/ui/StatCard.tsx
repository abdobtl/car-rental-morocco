import React from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  color = 'text-blue-600',
}) => {
  return (
    <div className="flex items-start justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <span className="text-3xl font-bold text-gray-900">{value}</span>
      </div>
      <div
        className={['flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-2xl', color]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      >
        {icon}
      </div>
    </div>
  );
};

export default StatCard;

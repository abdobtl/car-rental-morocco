import React from 'react';
import type { ReservationStatus, CarAvailability } from '../../types';

type BadgeStatus = ReservationStatus | CarAvailability | string;

interface BadgeProps {
  status: BadgeStatus;
  className?: string;
}

function getStatusClasses(status: BadgeStatus): string {
  switch (status) {
    case 'available':
    case 'confirmed':
      return 'bg-green-100 text-green-700';
    case 'pending':
      return 'bg-amber-100 text-amber-700';
    case 'cancelled':
    case 'unavailable':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-600';
  }
}

function formatLabel(status: BadgeStatus): string {
  return status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, ' ');
}

const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        getStatusClasses(status),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {formatLabel(status)}
    </span>
  );
};

export default Badge;

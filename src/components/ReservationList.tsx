import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Reservation } from '../types';
import ReservationCard from './ReservationCard';

interface ReservationListProps {
  reservations: Reservation[];
  onCancel: (id: string) => void;
  cancelLoadingId: string | null;
}

const ReservationList: React.FC<ReservationListProps> = ({
  reservations,
  onCancel,
  cancelLoadingId,
}) => {
  const { t } = useTranslation('reservations');

  if (reservations.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl glass-panel border border-[var(--glass-border)] py-16 text-center">
        <span className="text-5xl" aria-hidden="true">
          📋
        </span>
        <p className="text-[var(--text-muted)]">{t('dashboard.noReservations')}</p>
        <Link
          to="/"
          className="text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
        >
          Browse available cars →
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {reservations.map((reservation) => (
        <ReservationCard
          key={reservation.id}
          reservation={reservation}
          onCancel={onCancel}
          cancelLoading={cancelLoadingId === reservation.id}
        />
      ))}
    </div>
  );
};

export default ReservationList;

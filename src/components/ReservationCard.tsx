import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { Reservation } from '../types';
import Badge from './ui/Badge';
import Button from './ui/Button';

interface ReservationCardProps {
  reservation: Reservation;
  onCancel: (id: string) => void;
  cancelLoading: boolean;
}

const ReservationCard: React.FC<ReservationCardProps> = ({ reservation, onCancel, cancelLoading }) => {
  const { t } = useTranslation('reservations');
  const carName = reservation.car ? `${reservation.car.name} ${reservation.car.model}` : t('dashboard.car');

  const statusColors: Record<string, string> = {
    confirmed: 'border-l-emerald-500',
    pending: 'border-l-amber-400',
    cancelled: 'border-l-red-400',
  };

  return (
    <div className={`flex flex-col gap-4 rounded-2xl bg-white shadow-card border border-slate-100 border-l-4 ${statusColors[reservation.status] ?? 'border-l-slate-300'} p-5 sm:flex-row sm:items-center sm:gap-6 transition-all hover:shadow-card-hover`}>
      {/* Car image */}
      <div className="h-20 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
        {reservation.car?.image_url ? (
          <img src={reservation.car.image_url} alt={carName} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl text-slate-300">🚗</div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-2 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-slate-900 truncate">{carName}</h3>
          <Badge status={reservation.status} />
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {reservation.start_date} → {reservation.end_date}
          </span>
          <span className="flex items-center gap-1 font-semibold text-blue-700">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {reservation.total_price.toLocaleString()} MAD
          </span>
        </div>

        {/* Payment status */}
        {reservation.payment_status && reservation.payment_status !== 'unpaid' && (
          <div className="flex items-center gap-1.5">
            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
              reservation.payment_status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
              reservation.payment_status === 'proof_submitted' ? 'bg-amber-100 text-amber-700' :
              'bg-red-100 text-red-700'
            }`}>
              {reservation.payment_status === 'paid' ? '✅ Payé' :
               reservation.payment_status === 'proof_submitted' ? '⏳ Preuve envoyée' : '❌ Rejeté'}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-shrink-0 flex-col gap-2">
        {reservation.status === 'pending' && reservation.payment_status === 'unpaid' && (
          <Link to={`/payment/${reservation.id}`}>
            <Button variant="primary" size="sm" className="w-full">
              💳 Payer
            </Button>
          </Link>
        )}
        {reservation.status === 'pending' && (
          <Button variant="danger" size="sm" loading={cancelLoading} disabled={cancelLoading} onClick={() => onCancel(reservation.id)}>
            {t('cancel.confirmButton')}
          </Button>
        )}
      </div>
    </div>
  );
};

export default ReservationCard;

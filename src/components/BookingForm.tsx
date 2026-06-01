import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import type { Car } from '../types';
import { isValidDateRange } from '../utils/dateUtils';
import { calculateTotalPrice } from '../utils/pricingUtils';
import * as reservationService from '../services/reservationService';
import { useAuth } from '../contexts/AuthContext';
import Input from './ui/Input';
import Button from './ui/Button';

interface BookingFormProps {
  car: Car;
  onSuccess: (reservationId: string) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ car, onSuccess }) => {
  const { t } = useTranslation('reservations');
  const { session } = useAuth();
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Compute today's date string for min attribute
  const today = new Date().toISOString().split('T')[0];

  // Dynamically compute total price when both dates are valid
  const totalPrice =
    startDate && endDate && isValidDateRange(startDate, endDate)
      ? calculateTotalPrice(car.price_per_day, startDate, endDate)
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Redirect to login if not authenticated
    if (!session) {
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      setError(t('booking.startDate') + ' / ' + t('booking.endDate') + ' required');
      return;
    }

    if (!isValidDateRange(startDate, endDate)) {
      setError('Please select a valid date range (start date must be today or later, end date must be after start date).');
      return;
    }

    setLoading(true);
    try {
      const reservation = await reservationService.createReservation({
        car_id: car.id,
        start_date: startDate,
        end_date: endDate,
        total_price: calculateTotalPrice(car.price_per_day, startDate, endDate),
      });
      onSuccess(reservation.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl border border-[var(--glass-border)] p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">{t('booking.title')}</h2>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* Start date */}
        <Input
          label={t('booking.startDate')}
          type="date"
          value={startDate}
          min={today}
          onChange={(e) => {
            setStartDate(e.target.value);
            setError(null);
          }}
          required
        />

        {/* End date */}
        <Input
          label={t('booking.endDate')}
          type="date"
          value={endDate}
          min={startDate || today}
          onChange={(e) => {
            setEndDate(e.target.value);
            setError(null);
          }}
          required
        />

        {/* Dynamic price summary */}
        {totalPrice !== null && (
          <div className="rounded-xl bg-[var(--gold-pale)] border border-[var(--gold)]/30 px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--text-secondary)]">{t('booking.totalPrice')}</span>
              <span className="text-lg font-bold text-[var(--gold)]">
                {totalPrice.toLocaleString()} MAD
              </span>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <p role="alert" className="rounded-lg bg-red-500/20 border border-red-500/30 px-3 py-2 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Confirmation note */}
        <p className="text-xs text-[var(--text-muted)]">{t('booking.confirmationText')}</p>

        {/* Submit */}
        <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
          {t('booking.submitButton')}
        </Button>
      </form>
    </div>
  );
};

export default BookingForm;

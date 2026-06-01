import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getMyReservations } from '../services/reservationService';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorMessage from '../components/ui/ErrorMessage';

export default function BookingConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation('reservations');
  const { t: tCommon } = useTranslation('common');

  const { data: reservation, isLoading, isError, refetch } = useQuery({
    queryKey: ['reservations', 'confirmation', id],
    queryFn: () => getMyReservations().then((list) => list.find((r) => r.id === id) ?? null),
    enabled: !!id,
  });

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 bg-[var(--bg-primary)]">
      <div className="w-full max-w-lg">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <LoadingSpinner size="lg" />
            <p className="text-sm text-[var(--text-muted)]">{tCommon('loading')}</p>
          </div>
        )}

        {isError && (
          <div className="mx-auto max-w-md py-16">
            <ErrorMessage message="Impossible de charger les détails." onRetry={() => refetch()} />
          </div>
        )}

        {!isLoading && !isError && !reservation && (
          <div className="rounded-3xl glass-panel border border-[var(--glass-border)] px-8 py-10 text-center">
            <p className="text-[var(--text-secondary)]">Réservation introuvable.</p>
            <Button variant="secondary" className="mt-4" onClick={() => navigate('/')}>Retour à l'accueil</Button>
          </div>
        )}

        {reservation && (
          <div className="rounded-3xl glass-panel border border-[var(--glass-border)] overflow-hidden">
            {/* Success header */}
            <div className="px-8 py-10 text-center bg-gradient-to-r from-[rgba(124,58,237,0.2)] to-[rgba(201,168,76,0.1)]">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--gold-pale)] border border-[var(--gold)]/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-white">
                {t('confirmation.title')}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {t('confirmation.message')}
              </p>
            </div>

            {/* Details */}
            <div className="px-8 py-6">
              <div className="divide-y rounded-2xl overflow-hidden mb-6 glass-panel border border-[var(--glass-border)]">
                {reservation.car && (
                  <div className="flex items-center justify-between px-4 py-3.5 bg-[rgba(255,255,255,0.02)]">
                    <span className="text-sm text-[var(--text-muted)]">Voiture</span>
                    <span className="text-sm font-medium text-white">{reservation.car.name} {reservation.car.model}</span>
                  </div>
                )}
                <div className="flex items-center justify-between px-4 py-3.5 bg-[rgba(255,255,255,0.02)]">
                  <span className="text-sm text-[var(--text-muted)]">{t('booking.startDate')}</span>
                  <span className="text-sm font-medium text-white">{reservation.start_date}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3.5 bg-[rgba(255,255,255,0.02)]">
                  <span className="text-sm text-[var(--text-muted)]">{t('booking.endDate')}</span>
                  <span className="text-sm font-medium text-white">{reservation.end_date}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3.5 bg-[rgba(255,255,255,0.02)]">
                  <span className="text-sm text-[var(--text-muted)]">{t('booking.totalPrice')}</span>
                  <span className="text-lg font-bold text-[var(--gold)]">{reservation.total_price.toLocaleString()} MAD</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3.5 bg-[rgba(255,255,255,0.02)]">
                  <span className="text-sm text-[var(--text-muted)]">Statut</span>
                  <Badge status={reservation.status} />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button variant="primary" size="lg" className="w-full" onClick={() => navigate(`/payment/${reservation.id}`)}>
                  💳 Procéder au paiement
                </Button>
                <Button variant="secondary" size="lg" className="w-full" onClick={() => navigate('/dashboard')}>
                  {t('confirmation.viewDashboard')}
                </Button>
                <Link to="/" className="text-center text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                  Retour à l'accueil
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

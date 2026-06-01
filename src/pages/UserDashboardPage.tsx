import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMyReservations, cancelReservation } from '../services/reservationService';
import ReservationList from '../components/ReservationList';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorMessage from '../components/ui/ErrorMessage';

export default function UserDashboardPage() {
  const { t } = useTranslation('reservations');
  const queryClient = useQueryClient();
  const [cancelLoadingId, setCancelLoadingId] = useState<string | null>(null);

  const { data: reservations = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: ['reservations', 'mine'],
    queryFn: getMyReservations,
  });

  const cancelMutation = useMutation({
    mutationFn: cancelReservation,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['reservations', 'mine'] }); setCancelLoadingId(null); },
    onError: () => { setCancelLoadingId(null); },
  });

  const handleCancel = (id: string) => { setCancelLoadingId(id); cancelMutation.mutate(id); };

  const confirmed = reservations.filter(r => r.status === 'confirmed').length;
  const pending = reservations.filter(r => r.status === 'pending').length;
  const totalSpent = reservations.filter(r => r.status === 'confirmed').reduce((s, r) => s + r.total_price, 0);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <div className="border-b border-[var(--glass-border)] bg-[rgba(255,255,255,0.02)]">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white">
            {t('dashboard.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Gérez toutes vos réservations en un seul endroit.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats */}
        {!isLoading && !isError && reservations.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { value: reservations.length, label: 'Total', color: 'text-white' },
              { value: confirmed, label: 'Confirmées', color: 'text-green-400' },
              { value: `${totalSpent.toLocaleString()} MAD`, label: 'Dépensés', color: 'text-[var(--gold)]' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl p-5 text-center glass-panel border border-[var(--glass-border)]"
              >
                <div className={`text-xl font-bold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pending alert */}
        {pending > 0 && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl px-5 py-4 glass-panel border border-[var(--gold)]/30 bg-[var(--gold-pale)]">
            <span className="text-xl">⏳</span>
            <p className="text-sm text-[var(--text-secondary)]">
              Vous avez <strong className="text-[var(--gold)]">{pending}</strong> réservation{pending > 1 ? 's' : ''} en attente de paiement.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <LoadingSpinner size="lg" />
            <p className="text-sm text-[var(--text-muted)]">Chargement de vos réservations...</p>
          </div>
        )}

        {isError && (
          <ErrorMessage message={(error as Error)?.message ?? 'Erreur de chargement'} onRetry={() => refetch()} />
        )}

        {!isLoading && !isError && (
          <ReservationList reservations={reservations} onCancel={handleCancel} cancelLoadingId={cancelLoadingId} />
        )}

        {!isLoading && !isError && reservations.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="mb-6 flex items-center justify-center w-20 h-20 rounded-2xl glass-panel border border-[var(--gold)]/30 bg-[var(--gold-pale)]">
              <svg className="w-10 h-10 text-[var(--gold)]" viewBox="0 0 24 24" fill="none">
                <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <rect x="2" y="11" width="20" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M2 14h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Aucune réservation
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              Vous n'avez pas encore réservé de voiture.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 bg-[var(--gold)] text-black hover:bg-[var(--gold-light)]"
            >
              Explorer les voitures
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

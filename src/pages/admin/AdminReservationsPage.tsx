import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllReservations, updateReservationStatus, updatePaymentStatus } from '../../services/reservationService';
import type { Reservation, ReservationStatus } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { useRealtimeReservations } from '../../hooks/useRealtimeReservations';

export default function AdminReservationsPage() {
  const { t } = useTranslation('admin');
  const queryClient = useQueryClient();
  const [proofModal, setProofModal] = useState<{ url: string; reservationId: string } | null>(null);

  useRealtimeReservations();

  const { data: reservations = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['reservations', 'all'],
    queryFn: getAllReservations,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReservationStatus }) =>
      updateReservationStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reservations', 'all'] }),
  });

  const paymentMutation = useMutation({
    mutationFn: ({ id, paymentStatus }: { id: string; paymentStatus: 'paid' | 'rejected' }) =>
      updatePaymentStatus(id, paymentStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations', 'all'] });
      setProofModal(null);
    },
  });

  function getPaymentBadge(r: Reservation) {
    const ps = r.payment_status;
    if (!ps || ps === 'unpaid') return <span className="text-xs text-gray-400">Non payé</span>;
    if (ps === 'proof_submitted') return <span className="inline-flex items-center rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800">⏳ Preuve envoyée</span>;
    if (ps === 'paid') return <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">✅ Payé</span>;
    if (ps === 'rejected') return <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">❌ Rejeté</span>;
    return null;
  }

  return (
    <div className="page-content">
      <h1 className="mb-6 text-3xl font-bold text-white">{t('reservations.title')}</h1>

      {isLoading ? (
        <div className="flex justify-center py-16"><LoadingSpinner size="lg" /></div>
      ) : isError ? (
        <div className="mx-auto max-w-md py-16"><ErrorMessage message="Failed to load reservations." onRetry={() => refetch()} /></div>
      ) : (
        <div className="overflow-hidden rounded-2xl glass-panel border border-[var(--glass-border)]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--glass-border)]">
              <thead className="bg-[rgba(255,255,255,0.03)]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Client</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Voiture</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Dates</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Statut</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Paiement</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--glass-border)]">
                {reservations.map((reservation) => (
                  <tr key={reservation.id} className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-4 py-3 text-sm text-white">{reservation.profile?.name ?? '—'}</td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">
                      {reservation.car ? `${reservation.car.name} ${reservation.car.model}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">
                      {reservation.start_date} → {reservation.end_date}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-[var(--gold)]">
                      {reservation.total_price.toLocaleString()} MAD
                    </td>
                    <td className="px-4 py-3">
                      <Badge status={reservation.status} />
                    </td>
                    <td className="px-4 py-3">
                      {getPaymentBadge(reservation)}
                      {reservation.payment_proof_url && (
                        <button
                          onClick={() => setProofModal({ url: reservation.payment_proof_url!, reservationId: reservation.id })}
                          className="ml-2 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
                        >
                          Voir preuve
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <select
                          value={reservation.status}
                          onChange={(e) => statusMutation.mutate({ id: reservation.id, status: e.target.value as ReservationStatus })}
                          className="rounded-lg border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] px-2 py-1 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
                        >
                          <option value="pending">En attente</option>
                          <option value="confirmed">Confirmé</option>
                          <option value="cancelled">Annulé</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
                {reservations.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-sm text-[var(--text-muted)]">Aucune réservation.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment proof modal */}
      {proofModal && (
        <Modal isOpen={true} onClose={() => setProofModal(null)} title="Preuve de paiement">
          <div className="flex flex-col gap-4">
            <img
              src={proofModal.url}
              alt="Preuve de paiement"
              className="rounded-xl max-h-80 object-contain border border-gray-200 w-full"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
            <a href={proofModal.url} target="_blank" rel="noopener noreferrer" className="text-center text-sm text-blue-600 hover:underline">
              Ouvrir en plein écran
            </a>
            <div className="flex gap-3">
              <Button
                variant="primary"
                className="flex-1"
                loading={paymentMutation.isPending}
                onClick={() => paymentMutation.mutate({ id: proofModal.reservationId, paymentStatus: 'paid' })}
              >
                ✅ Confirmer le paiement
              </Button>
              <Button
                variant="danger"
                className="flex-1"
                loading={paymentMutation.isPending}
                onClick={() => paymentMutation.mutate({ id: proofModal.reservationId, paymentStatus: 'rejected' })}
              >
                ❌ Rejeter
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

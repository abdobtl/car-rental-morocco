import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getCarById } from '../services/carService';
import CarImageGallery from '../components/CarImageGallery';
import CarInfoPanel from '../components/CarInfoPanel';
import BookingForm from '../components/BookingForm';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import Button from '../components/ui/Button';

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation('cars');
  const { t: tCommon } = useTranslation('common');

  const { data: car, isLoading, isError, refetch } = useQuery({
    queryKey: ['cars', id],
    queryFn: () => getCarById(id!),
    enabled: !!id,
  });

  const handleBookingSuccess = (reservationId: string) => {
    navigate(`/booking-confirmation/${reservationId}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 relative z-1">
        {/* Back button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors group glass-panel px-4 py-2 border-[var(--gold)]/30 hover:border-[var(--gold)] text-[var(--gold)]"
          >
            <span className="flex h-6 w-6 items-center justify-center">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </span>
            {tCommon('buttons.back')}
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <LoadingSpinner size="lg" />
            <p className="text-[var(--text-secondary)] text-sm">{tCommon('loading')}</p>
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="mx-auto max-w-md py-16 space-y-4">
            <ErrorMessage message="Impossible de charger les détails de la voiture." onRetry={() => refetch()} />
            <div className="text-center">
              <Button variant="secondary" onClick={() => navigate('/')}>← Retour aux voitures</Button>
            </div>
          </div>
        )}

        {/* Car detail */}
        {car && (
          <div className="flex flex-col gap-8 fade-up">
            {/* Image */}
            <div className="overflow-hidden rounded-3xl shadow-lg border border-[var(--glass-border)]">
              <CarImageGallery imageUrl={car.image_url} carName={car.name} />
            </div>

            {/* Content grid */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
              {/* Car info — wider */}
              <div className="lg:col-span-3">
                <CarInfoPanel car={car} />
              </div>

              {/* Booking form or unavailable */}
              <div className="lg:col-span-2">
                {car.availability === 'available' ? (
                  <BookingForm car={car} onSuccess={handleBookingSuccess} />
                ) : (
                  <div className="glass-panel rounded-3xl border border-[var(--gold)]/30 p-8 text-center">
                    <div className="text-5xl mb-4">🚫</div>
                    <h3 className="text-lg font-bold mb-2 text-white">{t('detail.unavailableMessage')}</h3>
                    <p className="text-sm mb-6 text-[var(--text-secondary)]">Revenez plus tard ou explorez d'autres véhicules disponibles.</p>
                    <Button variant="secondary" size="sm" onClick={() => navigate('/')} className="w-full">
                      Voir d'autres voitures
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

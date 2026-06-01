import { useQuery } from '@tanstack/react-query';
import { getCars } from '../../services/carService';
import { getAllReservations } from '../../services/reservationService';
import { getAllUsers } from '../../services/userService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';

export default function AdminDashboardPage() {
  const carsQuery = useQuery({ queryKey: ['cars'], queryFn: getCars });
  const reservationsQuery = useQuery({ queryKey: ['reservations', 'all'], queryFn: getAllReservations });
  const usersQuery = useQuery({ queryKey: ['users'], queryFn: getAllUsers });

  const isLoading = carsQuery.isLoading || reservationsQuery.isLoading || usersQuery.isLoading;
  const isError = carsQuery.isError || reservationsQuery.isError || usersQuery.isError;

  function handleRetry() {
    if (carsQuery.isError) carsQuery.refetch();
    if (reservationsQuery.isError) reservationsQuery.refetch();
    if (usersQuery.isError) usersQuery.refetch();
  }

  const reservations = reservationsQuery.data ?? [];
  const cars = carsQuery.data ?? [];
  const users = usersQuery.data ?? [];

  // Revenue calculations
  const totalRevenue = reservations
    .filter(r => r.status === 'confirmed' || r.status === 'pending')
    .reduce((sum, r) => sum + r.total_price, 0);

  const confirmedRevenue = reservations
    .filter(r => r.status === 'confirmed')
    .reduce((sum, r) => sum + r.total_price, 0);

  const pendingReservations = reservations.filter(r => r.status === 'pending').length;
  const confirmedReservations = reservations.filter(r => r.status === 'confirmed').length;
  const cancelledReservations = reservations.filter(r => r.status === 'cancelled').length;
  const availableCars = cars.filter(c => c.availability === 'available').length;

  // Best performing cars (most reservations)
  const carReservationCount: Record<string, { name: string; model: string; count: number; revenue: number }> = {};
  reservations.forEach(r => {
    if (!r.car_id) return;
    if (!carReservationCount[r.car_id]) {
      carReservationCount[r.car_id] = { name: r.car?.name ?? '—', model: r.car?.model ?? '', count: 0, revenue: 0 };
    }
    carReservationCount[r.car_id].count++;
    carReservationCount[r.car_id].revenue += r.total_price;
  });

  const topCars = Object.values(carReservationCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Recent reservations
  const recentReservations = [...reservations]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  if (isLoading) return (
    <div className="flex justify-center py-16 min-h-screen bg-[var(--bg-primary)]">
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        <p className="text-[var(--text-secondary)]">
          Chargement du tableau de bord...
        </p>
      </div>
    </div>
  );

  if (isError) return (
    <div className="mx-auto max-w-md py-16 min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
      <ErrorMessage message="Impossible de charger les données." onRetry={handleRetry} />
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] relative z-1 space-y-8 py-8">
      {/* Header */}
      <div className="text-center mb-12 pt-8 px-4">
        <div className="inline-flex items-center gap-2 glass-panel px-4 py-2 mb-4 border-[var(--gold)]/30 bg-[var(--gold-pale)]">
          <div className="w-2 h-2 rounded-full bg-[var(--gold)] animate-pulse" />
          <span className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">
            Tableau de bord administrateur
          </span>
        </div>
        
        <h1 className="text-5xl lg:text-6xl font-black text-white mb-3">
          Vue d'ensemble
          <span className="block gradient-text">de l'activité</span>
        </h1>
        
        <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
          Statistiques et performances de votre plateforme de location
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 max-w-7xl mx-auto px-4 mb-12">
        {/* Total Revenue */}
        <div className="glass-panel rounded-2xl p-6 border border-[var(--glass-border)] hover:border-[var(--gold)]/50 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Revenus totaux
            </span>
            <span className="text-2xl">💰</span>
          </div>
          <div className="text-3xl font-bold text-[var(--gold)] mb-1">
            {totalRevenue.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            MAD générés
          </div>
        </div>

        {/* Confirmed Revenue */}
        <div className="glass-panel rounded-2xl p-6 border border-[var(--glass-border)] hover:border-green-500/50 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Revenus confirmés
            </span>
            <span className="text-2xl">✅</span>
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">
            {confirmedRevenue.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            MAD encaissés
          </div>
        </div>

        {/* Total Reservations */}
        <div className="glass-panel rounded-2xl p-6 border border-[var(--glass-border)] hover:border-[var(--purple)]/50 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Réservations
            </span>
            <span className="text-2xl">📅</span>
          </div>
          <div className="text-3xl font-bold text-[var(--purple-light)] mb-1">
            {reservations.length}
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            {confirmedReservations} confirmées
          </div>
        </div>

        {/* Users */}
        <div className="glass-panel rounded-2xl p-6 border border-[var(--glass-border)] hover:border-[var(--blue)]/50 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
              Utilisateurs
            </span>
            <span className="text-2xl">👥</span>
          </div>
          <div className="text-3xl font-bold text-[var(--blue)] mb-1">
            {users.length}
          </div>
          <div className="text-xs text-[var(--text-muted)]">
            clients inscrits
          </div>
        </div>
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-7xl mx-auto px-4 mb-12">
        <div className="glass-panel rounded-xl p-4 text-center border border-[var(--glass-border)]">
          <div className="text-2xl font-bold text-white mb-1">
            {cars.length}
          </div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Total voitures
          </div>
        </div>
        
        <div className="glass-panel rounded-xl p-4 text-center border border-[var(--glass-border)]">
          <div className="text-2xl font-bold text-green-400 mb-1">
            {availableCars}
          </div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Disponibles
          </div>
        </div>
        
        <div className="glass-panel rounded-xl p-4 text-center border border-[var(--glass-border)]">
          <div className="text-2xl font-bold text-[var(--gold)] mb-1">
            {pendingReservations}
          </div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
            En attente
          </div>
        </div>
        
        <div className="glass-panel rounded-xl p-4 text-center border border-[var(--glass-border)]">
          <div className="text-2xl font-bold text-red-400 mb-1">
            {cancelledReservations}
          </div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Annulées
          </div>
        </div>
      </div>

      {/* Bottom section: Top cars + Recent reservations */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-7xl mx-auto px-4 pb-12">
        {/* Top performing cars */}
        <div className="glass-panel rounded-2xl p-6 border border-[var(--glass-border)]">
          <h2 className="mb-6 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            🏆 Meilleures voitures
          </h2>
          {topCars.length === 0 ? (
            <p className="text-center py-8 text-[var(--text-muted)] italic">
              Aucune donnée disponible
            </p>
          ) : (
            <div className="space-y-4">
              {topCars.map((car, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between py-3 rounded-lg px-3 hover:bg-[var(--glass-hover)] transition-colors"
                  style={{ 
                    borderBottom: index < topCars.length - 1 ? `1px solid var(--glass-border)` : 'none',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span 
                      className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{
                        background: index === 0 ? 'var(--gold)' : index === 1 ? 'var(--purple)' : 'var(--blue)',
                      }}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {car.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {car.model}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-[var(--gold)]">
                      {car.revenue.toLocaleString()} MAD
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {car.count} réservation{car.count > 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent reservations */}
        <div className="glass-panel rounded-2xl p-6 border border-[var(--glass-border)]">
          <h2 className="mb-6 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            🕐 Réservations récentes
          </h2>
          {recentReservations.length === 0 ? (
            <p className="text-center py-8 text-[var(--text-muted)] italic">
              Aucune réservation
            </p>
          ) : (
            <div className="space-y-4">
              {recentReservations.map((r) => (
                <div 
                  key={r.id} 
                  className="flex items-center justify-between py-3 px-3 rounded-lg hover:bg-[var(--glass-hover)] transition-colors"
                  style={{ borderBottom: `1px solid var(--glass-border)` }}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {r.car ? `${r.car.name} ${r.car.model}` : '—'}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {r.profile?.name ?? 'Client'} · {r.start_date} → {r.end_date}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white mb-1">
                      {r.total_price.toLocaleString()} MAD
                    </div>
                    <span 
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border"
                      style={{
                        background: r.status === 'confirmed' ? 'rgba(34,197,94,0.1)' : r.status === 'pending' ? 'rgba(201,168,76,0.1)' : 'rgba(239,68,68,0.1)',
                        color: r.status === 'confirmed' ? '#22c55e' : r.status === 'pending' ? 'var(--gold)' : '#ef4444',
                        borderColor: r.status === 'confirmed' ? 'rgba(34,197,94,0.3)' : r.status === 'pending' ? 'rgba(201,168,76,0.3)' : 'rgba(239,68,68,0.3)'
                      }}
                    >
                      {r.status === 'confirmed' ? 'Confirmé' : r.status === 'pending' ? 'En attente' : 'Annulé'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

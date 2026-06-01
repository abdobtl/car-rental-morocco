import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { getMyReservations } from '../services/reservationService';
import { supabase } from '../lib/supabaseClient';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

export default function ProfilePage() {
  const { profile, session } = useAuth();
  const queryClient = useQueryClient();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [saveError, setSaveError] = useState<string | null>(null);

  const { data: reservations = [], isLoading } = useQuery({
    queryKey: ['reservations', 'mine'],
    queryFn: getMyReservations,
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('profiles')
        .update({ name: name.trim(), phone: phone.trim() || null })
        .eq('id', profile!.id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setEditing(false);
      setSaveError(null);
      window.location.reload();
    },
    onError: (err) => {
      setSaveError(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.');
    },
  });

  const totalSpent = reservations
    .filter(r => r.status === 'confirmed')
    .reduce((sum, r) => sum + r.total_price, 0);

  const confirmedCount = reservations.filter(r => r.status === 'confirmed').length;
  const pendingCount = reservations.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-6">

        {/* Profile card */}
        <div className="rounded-2xl overflow-hidden glass-panel border border-[var(--glass-border)]">
          {/* Header banner */}
          <div className="h-24 bg-gradient-to-r from-[rgba(124,58,237,0.2)] to-[rgba(201,168,76,0.1)]" />

          <div className="px-6 pb-6">
            <div className="-mt-10 mb-4 flex items-end justify-between">
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold border-4 border-[var(--bg-primary)] shadow-lg bg-gradient-to-br from-[var(--purple)] to-[var(--gold)]"
                style={{ color: 'white' }}
              >
                {profile?.name?.[0]?.toUpperCase() ?? '?'}
              </div>
              {!editing && (
                <Button variant="secondary" size="sm" onClick={() => { setName(profile?.name ?? ''); setPhone(profile?.phone ?? ''); setEditing(true); }}>
                  ✏️ Modifier
                </Button>
              )}
            </div>

            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-[var(--text-muted)] block mb-2 uppercase tracking-wider">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full rounded-lg border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] px-4 py-3 text-white placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--text-muted)] block mb-2 uppercase tracking-wider">
                    Numéro de téléphone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+212 6XX XXX XXX"
                    className="w-full rounded-lg border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] px-4 py-3 text-white placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  />
                </div>
                {saveError && <p className="text-sm text-red-400">{saveError}</p>}
                <div className="flex gap-3">
                  <Button variant="primary" size="sm" loading={updateMutation.isPending} onClick={() => updateMutation.mutate()}>
                    Sauvegarder
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setEditing(false)}>
                    Annuler
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-white">
                  {profile?.name}
                </h1>
                <p className="text-sm text-[var(--text-secondary)]">{session?.user?.email}</p>
                {profile?.phone && (
                  <p className="text-sm text-[var(--text-secondary)]">📞 {profile.phone}</p>
                )}
                {!profile?.phone && (
                  <p className="text-xs text-[var(--text-muted)] italic">
                    Aucun numéro — cliquez sur Modifier pour en ajouter un
                  </p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border"
                    style={profile?.role === 'admin'
                      ? { background: 'rgba(201,168,76,0.1)', color: '#c9a84c', borderColor: 'rgba(201,168,76,0.3)' }
                      : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.1)' }
                    }
                  >
                    {profile?.role === 'admin' ? '👑 Admin' : '👤 Client'}
                  </span>
                  <span
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border"
                    style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e', borderColor: 'rgba(34,197,94,0.3)' }}
                  >
                    ✅ Actif
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: reservations.length, label: 'Total réservations', color: 'text-white' },
            { value: confirmedCount, label: 'Confirmées', color: 'text-green-400' },
            { value: `${totalSpent.toLocaleString()} MAD`, label: 'Dépensés', color: 'text-[var(--gold)]' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl p-5 text-center glass-panel border border-[var(--glass-border)]">
              <div className={`text-xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Reservation history */}
        <div className="rounded-2xl p-6 glass-panel border border-[var(--glass-border)]">
          <h2 className="text-xl font-bold text-white mb-4">
            Historique des réservations
          </h2>

          {isLoading ? (
            <div className="flex justify-center py-8"><LoadingSpinner size="md" /></div>
          ) : reservations.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)] text-center py-8">
              Aucune réservation pour le moment.
            </p>
          ) : (
            <div className="space-y-3">
              {reservations.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center gap-4 rounded-xl p-4 bg-[rgba(255,255,255,0.03)] border border-[var(--glass-border)] hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                >
                  {r.car?.image_url ? (
                    <img src={r.car.image_url} alt={r.car.name} className="h-14 w-20 rounded-lg object-cover flex-shrink-0" />
                  ) : (
                    <div className="h-14 w-20 rounded-lg flex items-center justify-center flex-shrink-0 bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)]">
                      <svg className="w-7 h-7 text-[var(--text-muted)]" viewBox="0 0 24 24" fill="none">
                        <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        <rect x="2" y="11" width="20" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.5"/>
                        <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white">
                      {r.car ? `${r.car.name} ${r.car.model}` : '—'}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">
                      {r.start_date} → {r.end_date}
                    </div>
                    <div className="text-sm font-semibold text-[var(--gold)] mt-1">
                      {r.total_price.toLocaleString()} MAD
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <Badge status={r.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {pendingCount > 0 && (
          <div className="rounded-xl p-4 glass-panel border border-[var(--gold)]/30 bg-[var(--gold-pale)] text-sm text-[var(--text-secondary)]">
            ⏳ Vous avez <strong className="text-[var(--gold)]">{pendingCount}</strong> réservation{pendingCount > 1 ? 's' : ''} en attente de confirmation.
          </div>
        )}
      </div>
    </div>
  );
}

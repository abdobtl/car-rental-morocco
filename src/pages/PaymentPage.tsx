import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMyReservations, uploadPaymentProof } from '../services/reservationService';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorMessage from '../components/ui/ErrorMessage';

type PaymentMethod = 'card' | 'transfer';

export default function PaymentPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardProcessing, setCardProcessing] = useState(false);
  const [cardSuccess, setCardSuccess] = useState(false);

  const { data: reservation, isLoading, isError, refetch } = useQuery({
    queryKey: ['reservations', 'payment', id],
    queryFn: () => getMyReservations().then((list) => list.find((r) => r.id === id) ?? null),
    enabled: !!id,
  });

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setUploadError(null);
  }

  async function handleTransferSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !id) return;
    setUploading(true);
    setUploadError(null);
    try {
      await uploadPaymentProof(id, file);
      setUploaded(true);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleCardSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!cardName || !cardNumber || !expiry || !cvc) return;
    setCardProcessing(true);
    // Simulate payment processing
    await new Promise(r => setTimeout(r, 2000));
    setCardProcessing(false);
    setCardSuccess(true);
  }

  if (isLoading) return <div className="flex min-h-screen items-center justify-center"><LoadingSpinner size="lg" /></div>;
  if (isError) return <div className="flex min-h-screen items-center justify-center px-4"><ErrorMessage message="Impossible de charger la réservation." onRetry={() => refetch()} /></div>;
  if (!reservation) return <div className="flex min-h-screen items-center justify-center px-4"><p>Réservation introuvable.</p></div>;

  return (
    <div className="min-h-screen px-4 py-12 bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl lg:text-5xl font-black text-white text-center mb-12">
          Paiement de la
          <span className="block gradient-text">réservation</span>
        </h1>

        {/* Reservation summary */}
        <div className="mb-6 glass-panel rounded-2xl p-6 border border-[var(--glass-border)]">
          <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
            Récapitulatif
          </h2>
          <div className="space-y-3">
            {reservation.car && (
              <div className="flex justify-between py-3 border-b border-[var(--glass-border)]">
                <span className="text-sm text-[var(--text-muted)]">Voiture</span>
                <span className="text-sm font-semibold text-white">{reservation.car.name} {reservation.car.model}</span>
              </div>
            )}
            <div className="flex justify-between py-3 border-b border-[var(--glass-border)]">
              <span className="text-sm text-[var(--text-muted)]">Total à payer</span>
              <span className="text-2xl font-bold text-[var(--gold)]">{reservation.total_price.toLocaleString()} MAD</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-sm text-[var(--text-muted)]">Statut</span>
              <Badge status={reservation.status} />
            </div>
          </div>
        </div>

        {/* Payment method selector */}
        <div className="mb-6 glass-panel rounded-2xl p-6 border border-[var(--glass-border)]">
          <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
            Méthode de paiement
          </h2>
          <div className="flex gap-3">
            <button
              onClick={() => setPaymentMethod('card')}
              className="flex-1 rounded-xl p-4 text-left transition-all border"
              style={{
                borderColor: paymentMethod === 'card' ? 'var(--gold)' : 'var(--glass-border)',
                background: paymentMethod === 'card' ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0.02)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">💳</div>
                <div>
                  <div className="text-sm font-semibold text-white">Carte bancaire</div>
                  <div className="text-xs text-[var(--text-muted)]">Paiement instantané</div>
                </div>
              </div>
            </button>
            <button
              onClick={() => setPaymentMethod('transfer')}
              className="flex-1 rounded-xl p-4 text-left transition-all border"
              style={{
                borderColor: paymentMethod === 'transfer' ? 'var(--gold)' : 'var(--glass-border)',
                background: paymentMethod === 'transfer' ? 'rgba(201,168,76,0.1)' : 'rgba(255,255,255,0.02)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">🏦</div>
                <div>
                  <div className="text-sm font-semibold text-white">Virement bancaire</div>
                  <div className="text-xs text-[var(--text-muted)]">Avec preuve de paiement</div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Card payment form */}
        {paymentMethod === 'card' && !cardSuccess && (
          <div className="mb-6 glass-panel rounded-2xl p-6 border border-[var(--glass-border)]">
            <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
              Informations de carte
            </h2>
            <form onSubmit={handleCardSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-[var(--text-muted)] block mb-2">Numéro de carte</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())}
                  placeholder="1234 5678 9012 3456"
                  className="w-full rounded-lg border bg-[rgba(255,255,255,0.05)] px-4 py-3 text-white placeholder-[var(--text-muted)] border-[var(--glass-border)] focus:border-[var(--gold)] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="text-xs text-[var(--text-muted)] block mb-2">Nom sur la carte</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="JOHN DOE"
                  className="w-full rounded-lg border bg-[rgba(255,255,255,0.05)] px-4 py-3 text-white placeholder-[var(--text-muted)] border-[var(--glass-border)] focus:border-[var(--gold)] focus:outline-none"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[var(--text-muted)] block mb-2">Expiration</label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                      setExpiry(digits.length >= 3 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits);
                    }}
                    placeholder="MM/YY"
                    className="w-full rounded-lg border bg-[rgba(255,255,255,0.05)] px-4 py-3 text-white placeholder-[var(--text-muted)] border-[var(--glass-border)] focus:border-[var(--gold)] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--text-muted)] block mb-2">CVC</label>
                  <input
                    type="text"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="123"
                    className="w-full rounded-lg border bg-[rgba(255,255,255,0.05)] px-4 py-3 text-white placeholder-[var(--text-muted)] border-[var(--glass-border)] focus:border-[var(--gold)] focus:outline-none"
                    required
                  />
                </div>
              </div>
              <Button type="submit" variant="primary" size="lg" loading={cardProcessing} className="w-full mt-4">
                {cardProcessing ? 'Traitement...' : `Payer ${reservation.total_price.toLocaleString()} MAD`}
              </Button>
            </form>
          </div>
        )}

        {/* Card success */}
        {cardSuccess && (
          <div className="mb-6 glass-panel rounded-2xl p-6 text-center border border-green-500/30 bg-green-500/10">
            <div className="text-5xl mb-3">🎉</div>
            <h3 className="text-2xl font-bold text-green-400 mb-2">Paiement réussi !</h3>
            <p className="text-sm text-green-400/80">Votre réservation est confirmée.</p>
          </div>
        )}

        {/* Bank transfer */}
        {paymentMethod === 'transfer' && (
          <>
            <div className="mb-6 glass-panel rounded-2xl p-6 border border-[var(--gold)]/30 bg-[var(--gold-pale)]">
              <h2 className="text-xs font-semibold text-[var(--gold)] uppercase tracking-wider mb-4">
                Instructions de virement
              </h2>
              <div className="space-y-3">
                {[
                  { label: 'Banque', value: 'Attijariwafa Bank' },
                  { label: 'RIB', value: '007 780 0001234567890123 45' },
                  { label: 'Montant', value: `${reservation.total_price.toLocaleString()} MAD` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-sm text-[var(--text-muted)]">{label} :</span>
                    <span className="text-sm font-semibold text-white">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {!uploaded && (
              <div className="mb-6 glass-panel rounded-2xl p-6 border border-[var(--glass-border)]">
                <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
                  Preuve de paiement
                </h2>
                <form onSubmit={handleTransferSubmit} className="space-y-4">
                  <label className="flex flex-col items-center justify-center gap-2 rounded-xl p-8 cursor-pointer transition-colors border-2 border-dashed border-[var(--glass-border)] hover:border-[var(--gold)]">
                    <span className="text-3xl">📷</span>
                    <span className="text-sm text-[var(--text-muted)]">Cliquez pour sélectionner une image</span>
                    <input type="file" accept="image/*,.pdf" onChange={handleFileChange} className="hidden" />
                  </label>
                  {preview && <img src={preview} alt="Aperçu" className="rounded-xl max-h-48 object-contain border border-[var(--glass-border)]" />}
                  {uploadError && <p className="text-red-400 text-sm">{uploadError}</p>}
                  <Button type="submit" variant="primary" size="lg" loading={uploading} disabled={!file} className="w-full">
                    Envoyer la preuve
                  </Button>
                </form>
              </div>
            )}

            {uploaded && (
              <div className="mb-6 glass-panel rounded-2xl p-6 text-center border border-green-500/30 bg-green-500/10">
                <div className="text-5xl mb-3">✅</div>
                <h3 className="text-2xl font-bold text-green-400">Preuve envoyée !</h3>
              </div>
            )}
          </>
        )}

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => navigate('/dashboard')} className="flex-1">Mes réservations</Button>
          <Link to="/" className="flex-1"><Button variant="ghost" className="w-full">Accueil</Button></Link>
        </div>
      </div>
    </div>
  );
}
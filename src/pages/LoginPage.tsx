import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { signIn } from '../services/authService';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function LoginPage() {
  const { t } = useTranslation('auth');
  const navigate = useNavigate();
  const location = useLocation();
  const { session } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  if (session) {
    const from = (location.state as { from?: string })?.from ?? '/';
    navigate(from, { replace: true });
    return null;
  }

  const validate = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    if (!email.trim()) errors.email = t('errors.requiredField');
    if (!password) errors.password = t('errors.requiredField');
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;
    setLoading(true);
    try {
      await signIn(email, password);
      const from = (location.state as { from?: string })?.from ?? '/';
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : t('errors.invalidCredentials'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      {/* ── Left panel — dark luxury ── */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center bg-gradient-to-br from-[#04091A] via-[#0A1628] to-[#0D1F3C]">
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 70% at 60% 50%, rgba(30,80,160,0.2) 0%, transparent 70%)' }}
        />
        {/* Gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6), transparent)' }} />

        <div className="relative text-center px-12 max-w-sm">
          {/* Car icon */}
          <div className="mx-auto mb-8 flex items-center justify-center w-20 h-20 rounded-2xl glass-panel border-[var(--gold)]/30">
            <svg className="w-10 h-10 text-[var(--gold)]" viewBox="0 0 24 24" fill="none">
              <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <rect x="2" y="11" width="20" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M2 14h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>

          <h2 className="mb-3 text-white text-4xl font-light">
            Car Rental
            <span className="block italic text-[var(--gold)]">Morocco</span>
          </h2>
          <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">
            La plateforme de location de voitures la plus fiable au Maroc.
          </p>

          <div className="mt-10 flex justify-center gap-8">
            {['100+ Voitures', 'Prix compétitifs', 'Support 24/7'].map((item) => (
              <div key={item} className="flex flex-col items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 relative z-1">
        <div className="w-full max-w-md">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm mb-8 transition-colors text-[var(--text-muted)] hover:text-[var(--gold)]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Retour à l'accueil
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-4xl font-light text-white">
              {t('login.title')}
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)] font-light">
              Bienvenue ! Connectez-vous à votre compte.
            </p>
          </div>

          {/* Form card */}
          <div className="glass-panel rounded-2xl p-8 border border-[var(--glass-border)]">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <Input
                label={t('login.emailLabel')}
                type="email"
                autoComplete="email"
                placeholder={t('login.emailPlaceholder')}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setFieldErrors((prev) => ({ ...prev, email: undefined })); }}
                error={fieldErrors.email}
                required
              />

              <Input
                label={t('login.passwordLabel')}
                type="password"
                autoComplete="current-password"
                placeholder={t('login.passwordPlaceholder')}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setFieldErrors((prev) => ({ ...prev, password: undefined })); }}
                error={fieldErrors.password}
                required
              />

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm bg-red-500/20 border border-red-500/30 text-red-400"
                >
                  <svg className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full mt-1">
                {t('login.submitButton')}
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
            {t('login.noAccount')}{' '}
            <Link
              to="/register"
              className="font-medium text-[var(--gold)] hover:underline transition-colors"
            >
              {t('login.registerLink')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

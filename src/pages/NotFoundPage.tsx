import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFoundPage() {
  const { t } = useTranslation('errors')
  const navigate = useNavigate()

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4 text-center"
      style={{ background: '#F8F8F6' }}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(201,168,76,0.04)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(10,22,40,0.04)' }} />
      </div>

      <div className="relative">
        {/* 404 number */}
        <div
          className="leading-none select-none"
          aria-hidden="true"
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            fontSize: 'clamp(8rem, 20vw, 14rem)',
            fontWeight: 300,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(201,168,76,0.25)',
            letterSpacing: '-0.04em',
          }}
        >
          404
        </div>

        <div className="mt-2 mb-8">
          <h1
            className="mb-2"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '1.8rem', fontWeight: 300, color: '#1A1A2E', letterSpacing: '-0.01em' }}
          >
            {t('pageNotFound')}
          </h1>
          <p
            className="max-w-sm mx-auto"
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', color: '#999', fontWeight: 300, lineHeight: 1.7 }}
          >
            {t('pageNotFoundMessage')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm transition-all duration-200"
          style={{ background: '#0A1628', color: 'white', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#C9A84C'; (e.currentTarget as HTMLElement).style.color = '#0A1628'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#0A1628'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          {t('goHome')}
        </button>
      </div>
    </div>
  )
}

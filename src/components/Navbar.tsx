import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { signOut } from '../services/authService'
import NotificationBell from './NotificationBell'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { t } = useTranslation('common')
  const { session, profile } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)

  const isAuthenticated = !!session
  const isAdmin = profile?.role === 'admin'

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleLogout() {
    await signOut()
    setUserMenuOpen(false)
    setMobileOpen(false)
    navigate('/')
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="sticky top-0 z-40 backdrop-filter backdrop-blur-[24px] bg-[rgba(2,8,24,0.75)] border-b border-[rgba(255,255,255,0.07)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="hidden sm:block">
              <span className="text-white font-bold text-lg tracking-wide">
                CAR RENTAL
              </span>
              <span className="text-[var(--gold)] font-extrabold text-lg tracking-wide ml-1">
                MOROCCO
              </span>
            </div>
            <span className="sm:hidden text-white font-bold text-lg tracking-wide">
              CRM
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
                isActive('/') 
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[var(--gold)] after:content-[""]' 
                  : 'text-[var(--text-secondary)] hover:text-white hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-[var(--gold)] hover:after:content-[""] hover:after:transform hover:after:scale-x-100 after:transform after:scale-x-0 after:transition-transform after:duration-300'
              }`}
            >
              {t('nav.home')}
            </Link>

            {isAuthenticated && (
              <Link
                to="/dashboard"
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
                  isActive('/dashboard') 
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[var(--gold)] after:content-[""]' 
                    : 'text-[var(--text-secondary)] hover:text-white hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-[var(--gold)] hover:after:content-[""] hover:after:transform hover:after:scale-x-100 after:transform after:scale-x-0 after:transition-transform after:duration-300'
                }`}
              >
                {t('nav.dashboard')}
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin/dashboard"
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
                  location.pathname.startsWith('/admin') 
                    ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[var(--gold)] after:content-[""]' 
                    : 'text-[var(--text-secondary)] hover:text-white hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-[var(--gold)] hover:after:content-[""] hover:after:transform hover:after:scale-x-100 after:transform after:scale-x-0 after:transition-transform after:duration-300'
                }`}
              >
                {t('nav.admin')}
              </Link>
            )}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Selector */}
            <LanguageSwitcher />

            {isAuthenticated && (
              <div className="text-white">
                <NotificationBell />
              </div>
            )}

            {isAuthenticated ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="glass-panel flex items-center gap-2 px-3 py-2 text-sm font-medium text-white hover:border-[var(--gold)] transition-all duration-300 focus:outline-none"
                  aria-haspopup="menu"
                  aria-expanded={userMenuOpen}
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--gold-pale)] border border-[var(--gold)] text-[var(--gold)] text-xs font-bold">
                    {profile?.name?.[0]?.toUpperCase() ?? '?'}
                  </div>
                  <span className="max-w-[100px] truncate">{profile?.name}</span>
                  <svg
                    className={`w-3 h-3 text-[var(--text-muted)] transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-52 glass-panel rounded-2xl shadow-2xl py-2 animate-fade-up"
                  >
                    <div className="px-4 py-3 mb-2 border-b border-[rgba(255,255,255,0.08)]">
                      <p className="text-sm font-semibold text-white truncate">{profile?.name}</p>
                      <p className="text-xs text-[var(--text-muted)] truncate">{session?.user?.email}</p>
                    </div>
                    <Link 
                      to="/profile" 
                      role="menuitem" 
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors duration-300"
                    >
                      <span className="text-base">👤</span> Mon profil
                    </Link>
                    <Link 
                      to="/dashboard" 
                      role="menuitem" 
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors duration-300"
                    >
                      <span className="text-base">📋</span> {t('nav.dashboard')}
                    </Link>
                    <div className="h-px my-2 bg-[rgba(255,255,255,0.08)]" />
                    <button 
                      type="button" 
                      role="menuitem" 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 transition-colors duration-300"
                    >
                      <span className="text-base">🚪</span> {t('nav.logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors duration-300 tracking-wide"
                >
                  {t('nav.login')}
                </Link>
                <Link 
                  to="/register" 
                  className="btn-primary text-sm"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:text-white transition-colors duration-300 focus:outline-none"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-panel border-t border-[rgba(255,255,255,0.1)] mx-4 mb-4 rounded-2xl">
          <div className="px-4 py-3 space-y-1">
            <Link 
              to="/" 
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-medium tracking-wide transition-colors duration-300 ${
                isActive('/') ? 'text-[var(--gold)] bg-[var(--gold-pale)]' : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              {t('nav.home')}
            </Link>
            {isAuthenticated && (
              <Link 
                to="/dashboard" 
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-medium tracking-wide transition-colors duration-300 ${
                  isActive('/dashboard') ? 'text-[var(--gold)] bg-[var(--gold-pale)]' : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {t('nav.dashboard')}
              </Link>
            )}
            {isAdmin && (
              <Link 
                to="/admin/dashboard" 
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-medium tracking-wide transition-colors duration-300 ${
                  location.pathname.startsWith('/admin') ? 'text-[var(--gold)] bg-[var(--gold-pale)]' : 'text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {t('nav.admin')}
              </Link>
            )}
            {!isAuthenticated ? (
              <>
                <Link 
                  to="/login" 
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-colors duration-300"
                >
                  {t('nav.login')}
                </Link>
                <Link 
                  to="/register" 
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-sm btn-primary w-full"
                >
                  {t('nav.register')}
                </Link>
              </>
            ) : (
              <button 
                type="button" 
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 transition-colors duration-300"
              >
                🚪 {t('nav.logout')}
              </button>
            )}
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.08)]">
            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <span>🌐</span>
              <span>Langue</span>
            </div>
            <LanguageSwitcher />
            {isAuthenticated && <NotificationBell />}
          </div>
        </div>
      )}
    </nav>
  )
}

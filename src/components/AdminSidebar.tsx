import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  {
    to: '/admin/dashboard',
    labelKey: 'sidebar.dashboard',
    icon: '📊',
  },
  {
    to: '/admin/cars',
    labelKey: 'sidebar.cars',
    icon: '🚗',
  },
  {
    to: '/admin/add-luxury-cars',
    labelKey: 'sidebar.addLuxuryCars',
    icon: '✨',
  },
  {
    to: '/admin/users',
    labelKey: 'sidebar.users',
    icon: '👥',
  },
  {
    to: '/admin/reservations',
    labelKey: 'sidebar.reservations',
    icon: '📅',
  },
];

const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation('admin');

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    [
      'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 relative',
      isActive
        ? 'text-[var(--gold)] bg-[var(--gold-pale)] border-l-4 border-[var(--gold)]'
        : 'text-[var(--text-secondary)] hover:text-white hover:bg-[var(--glass-hover)]',
    ].join(' ');

  const sidebarContent = (
    <div className="flex flex-col h-full glass-panel bg-[rgba(2,8,24,0.9)] border-r border-[rgba(255,255,255,0.07)]">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-[rgba(255,255,255,0.07)]">
        <Link to="/" className="flex items-center gap-3 group" onClick={onClose}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--gold)] to-[var(--gold-light)] text-black text-lg font-bold shadow-lg">
            A
          </div>
          <div>
            <div className="text-sm font-bold text-white">Admin Panel</div>
            <div className="text-xs text-[var(--text-muted)]">Car Rental Morocco</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-2 p-4 flex-1" aria-label="Admin navigation">
        <p className="px-4 mb-4 text-xs font-bold uppercase tracking-wider text-[var(--gold)]">Navigation</p>
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={linkClasses} onClick={onClose}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--glass)] text-lg">
              {item.icon}
            </span>
            {t(item.labelKey)}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[rgba(255,255,255,0.07)]">
        <Link to="/" onClick={onClose}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-white hover:bg-[var(--glass-hover)] transition-all duration-300">
          <span className="text-lg">🏠</span> Voir le site
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-72 flex-shrink-0 lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <aside className="absolute inset-y-0 left-0 w-72 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between glass-panel border-b border-[rgba(255,255,255,0.07)] px-4 py-3">
              <span className="font-bold text-white">Menu</span>
              <button onClick={onClose} aria-label="Close sidebar"
                className="glass-panel p-2 text-[var(--text-secondary)] hover:text-white hover:border-[var(--gold)] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;

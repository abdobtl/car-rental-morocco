import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Car } from '../types';

interface CarCardProps {
  car: Car;
}

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"%3E%3Crect width="400" height="240" fill="%23060f2e"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="%23c9a84c"%3ENo image%3C/text%3E%3C/svg%3E';

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const { t } = useTranslation('cars');
  const { t: tCommon } = useTranslation('common');
  const isAvailable = car.availability === 'available';

  return (
    <Link
      to={`/cars/${car.id}`}
      className="car-card group flex flex-col overflow-hidden focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2 focus:ring-offset-transparent"
      aria-label={`${car.name} ${car.model}`}
    >
      {/* Image container */}
      <div className="relative w-full overflow-hidden bg-[var(--bg-tertiary)] rounded-t-[20px]" style={{ aspectRatio: '16/10' }}>
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
        
        <img
          src={car.image_url ?? PLACEHOLDER_IMAGE}
          alt={`${car.name} ${car.model}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = PLACEHOLDER_IMAGE;
          }}
          loading="lazy"
        />

        {/* Availability badge */}
        <div className="absolute top-4 left-4 z-20">
          {isAvailable ? (
            <div className="glass-panel flex items-center gap-2 px-3 py-1.5 border-green-500/30 bg-green-500/10">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-semibold text-green-300 uppercase tracking-wider">
                Disponible
              </span>
            </div>
          ) : (
            <div className="glass-panel flex items-center gap-2 px-3 py-1.5 border-red-500/30 bg-red-500/10">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <span className="text-xs font-semibold text-red-300 uppercase tracking-wider">
                Indisponible
              </span>
            </div>
          )}
        </div>

        {/* Category badge */}
        <div className="absolute top-4 right-4 z-20">
          <div className="glass-panel px-3 py-1.5 border-[var(--gold)]/30 bg-[var(--gold-pale)]">
            <span className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">
              {car.category}
            </span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="relative flex flex-1 flex-col p-6 bg-[var(--glass)] backdrop-filter backdrop-blur-16 border-x border-b border-[var(--glass-border)] rounded-b-[20px] group-hover:bg-[var(--glass-hover)] transition-all duration-300">
        {/* Name + model */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-white line-clamp-1 mb-1">
            {car.name}
          </h3>
          <p className="text-sm text-[var(--text-muted)] line-clamp-1 font-medium">
            {car.model}
          </p>
        </div>

        {/* Specs row */}
        <div className="flex items-center gap-4 mb-4 text-[var(--text-muted)]">
          <div className="flex items-center gap-1">
            <span className="text-xs">❄️</span>
            <span className="text-xs">AC</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs">🗺️</span>
            <span className="text-xs">GPS</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs">⚙️</span>
            <span className="text-xs">Auto</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[rgba(255,255,255,0.1)] mb-4" />

        {/* Price section */}
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-[var(--gold)]">
              {car.price_per_day.toLocaleString()}
            </span>
            <span className="text-xs text-[var(--text-muted)]">MAD</span>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            {t('listing.pricePerDay')}
          </span>
        </div>

        {/* CTA Button - positioned absolutely to not affect layout */}
        {isAvailable && (
          <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="btn-primary text-xs px-4 py-2 whitespace-nowrap">
              {tCommon('buttons.bookNow')}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CarCard;

import React from 'react';
import { useTranslation } from 'react-i18next';
import type { Car } from '../types';
import Badge from './ui/Badge';

interface CarInfoPanelProps {
  car: Car;
}

const CarInfoPanel: React.FC<CarInfoPanelProps> = ({ car }) => {
  const { t } = useTranslation('cars');

  return (
    <div className="flex flex-col gap-6 glass-panel p-6 rounded-2xl border border-[var(--glass-border)]">
      {/* Name & model */}
      <div>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{car.name}</h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">{car.model}</p>
      </div>

      {/* Badges row */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center rounded-full bg-[var(--gold-pale)] px-3 py-1 text-xs font-semibold text-[var(--gold)] border border-[var(--gold)]/30">
          {car.category}
        </span>
        <Badge status={car.availability} />
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-2 py-4 border-t border-b border-[var(--glass-border)]">
        <span className="text-4xl font-extrabold text-[var(--gold)]">
          {car.price_per_day.toLocaleString()} MAD
        </span>
        <span className="text-sm text-[var(--text-muted)]">{t('detail.pricePerDay')}</span>
      </div>

      {/* Description */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t('detail.description')}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {car.description ?? t('detail.noDescription')}
        </p>
      </div>
    </div>
  );
};

export default CarInfoPanel;

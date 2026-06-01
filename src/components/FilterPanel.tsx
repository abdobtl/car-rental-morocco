import React from 'react';
import { useTranslation } from 'react-i18next';
import type { CarFilters, CarAvailability } from '../types';

interface PriceRangeFilterProps {
  minPrice?: number;
  maxPrice?: number;
  onChange: (min?: number, max?: number) => void;
}

const PriceRangeFilter: React.FC<PriceRangeFilterProps> = ({ minPrice, maxPrice, onChange }) => {
  const { t } = useTranslation('cars');
  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">
        {t('filters.priceRange')}
      </label>
      <div className="flex items-center gap-2 w-full overflow-hidden">
        <input
          type="number"
          min={0}
          value={minPrice ?? ''}
          onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value), maxPrice)}
          placeholder={t('filters.minPrice')}
          aria-label={t('filters.minPrice')}
          className="glass-input min-w-0 flex-1 text-sm"
        />
        <span className="text-[var(--gold)] font-bold flex-shrink-0">—</span>
        <input
          type="number"
          min={0}
          value={maxPrice ?? ''}
          onChange={(e) => onChange(minPrice, e.target.value === '' ? undefined : Number(e.target.value))}
          placeholder={t('filters.maxPrice')}
          aria-label={t('filters.maxPrice')}
          className="glass-input min-w-0 flex-1 text-sm"
        />
      </div>
    </div>
  );
};

interface CategoryFilterProps {
  value?: string;
  categories: string[];
  onChange: (category?: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ value, categories, onChange }) => {
  const { t } = useTranslation('cars');
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="category-filter" className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">
        {t('filters.category')}
      </label>
      <select
        id="category-filter"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value || undefined)}
        className="glass-input cursor-pointer"
      >
        <option value="">{t('filters.allCategories')}</option>
        {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
      </select>
    </div>
  );
};

interface AvailabilityFilterProps {
  value?: CarAvailability;
  onChange: (availability?: CarAvailability) => void;
}

const AvailabilityFilter: React.FC<AvailabilityFilterProps> = ({ value, onChange }) => {
  const { t } = useTranslation('cars');
  const options: { label: string; value: CarAvailability | '' }[] = [
    { label: t('filters.allAvailability'), value: '' },
    { label: t('listing.available'), value: 'available' },
    { label: t('listing.unavailable'), value: 'unavailable' },
  ];
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="availability-filter" className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider">
        {t('filters.availability')}
      </label>
      <select
        id="availability-filter"
        value={value ?? ''}
        onChange={(e) => onChange((e.target.value as CarAvailability) || undefined)}
        className="glass-input cursor-pointer"
      >
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  );
};

interface FilterPanelProps {
  filters: CarFilters;
  onFiltersChange: (filters: CarFilters) => void;
  categories: string[];
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFiltersChange, categories }) => {
  const { t } = useTranslation('cars');
  const hasActiveFilters = !!(filters.minPrice || filters.maxPrice || filters.category || filters.availability);

  return (
    <aside className="glass-panel p-6 space-y-6 overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--gold-pale)] border border-[var(--gold)]/30">
            <svg className="h-4 w-4 text-[var(--gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-white">
            {t('filters.title')}
          </h2>
          {hasActiveFilters && (
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--gold)] text-xs font-bold text-black">
              {[filters.minPrice, filters.maxPrice, filters.category, filters.availability].filter(Boolean).length}
            </div>
          )}
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => onFiltersChange({ sort: filters.sort })}
            className="text-xs font-semibold text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors duration-300 uppercase tracking-wider"
          >
            {t('filters.reset')}
          </button>
        )}
      </div>

      <div className="h-px bg-[rgba(255,255,255,0.06)]" />

      <PriceRangeFilter
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onChange={(min, max) => onFiltersChange({ ...filters, minPrice: min, maxPrice: max })}
      />

      <div className="h-px bg-[rgba(255,255,255,0.06)]" />

      <CategoryFilter
        value={filters.category}
        categories={categories}
        onChange={(category) => onFiltersChange({ ...filters, category })}
      />

      <div className="h-px bg-[rgba(255,255,255,0.06)]" />

      <AvailabilityFilter
        value={filters.availability}
        onChange={(availability) => onFiltersChange({ ...filters, availability })}
      />
    </aside>
  );
};

export default FilterPanel;

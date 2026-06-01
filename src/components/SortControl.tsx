import React from 'react';
import { useTranslation } from 'react-i18next';
import type { SortOption } from '../types';

interface SortControlProps {
  value: SortOption;
  onChange: (sort: SortOption) => void;
}

const SortControl: React.FC<SortControlProps> = ({ value, onChange }) => {
  const { t } = useTranslation('cars');

  const options: { value: SortOption; label: string }[] = [
    { value: 'default', label: t('sort.default') },
    { value: 'price_asc', label: t('sort.priceAsc') },
    { value: 'price_desc', label: t('sort.priceDesc') },
  ];

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="sort-control"
        className="text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap"
      >
        {t('sort.label')}
      </label>
      <select
        id="sort-control"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="glass-input cursor-pointer min-w-[160px]"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
};

export default SortControl;

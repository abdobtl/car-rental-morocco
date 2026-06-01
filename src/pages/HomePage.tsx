import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { getCars } from '../services/carService';
import { applyFilters } from '../utils/filterUtils';
import type { CarFilters } from '../types';
import FilterPanel from '../components/FilterPanel';
import SortControl from '../components/SortControl';
import CarGrid from '../components/CarGrid';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import AICarRecommendation from '../components/AICarRecommendation';
import Car3DModel from '../components/Car3DModel';
import MouseParallax from '../components/MouseParallax';
import { useRealtimeCars } from '../hooks/useRealtimeCars';

export default function HomePage() {
  const { t } = useTranslation('cars');
  const { t: tCommon } = useTranslation('common');

  useRealtimeCars();

  const [filters, setFilters] = useState<CarFilters>({ sort: 'default' });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { data: cars = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['cars'],
    queryFn: getCars,
  });

  const categories = useMemo(
    () => Array.from(new Set(cars.map((c) => c.category))).sort(),
    [cars]
  );

  const filteredCars = useMemo(() => applyFilters(cars, filters), [cars, filters]);

  const handleSearchChange = (search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  };

  return (
    <div className="min-h-screen">
      <MouseParallax />
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-32">
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* Left column: text */}
            <div className="flex-1 lg:w-[55%] text-center lg:text-left fade-up">
              {/* Top badge */}
              <div className="hero-badge fade-up fade-up-delay-1">
                <div className="badge-pulse-dot" />
                <span>
                  Plateforme #1 de location au Maroc
                </span>
              </div>

              {/* Main title */}
              <h1 className="mb-6 leading-tight tracking-tight">
                <span className="block text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-2 fade-up fade-up-delay-2">
                  Trouvez votre
                </span>
                <span className="block text-6xl lg:text-7xl xl:text-8xl font-black hero-gradient-text fade-up fade-up-delay-3">
                  voiture idéale
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mb-10 max-w-lg mx-auto lg:mx-0 text-lg text-[var(--text-secondary)] leading-relaxed fade-up fade-up-delay-4">
                Des centaines de véhicules disponibles partout au Maroc. Réservez en quelques clics avec notre technologie de pointe.
              </p>

              {/* Search bar */}
              <div className="relative mb-12 max-w-lg mx-auto lg:mx-0 fade-up fade-up-delay-5">
                <div className="relative flex items-center">
                  <svg
                    className="absolute left-4 w-5 h-5 text-[var(--gold)] pointer-events-none"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    className="hero-search pl-12 pr-4"
                    placeholder="Rechercher par nom ou modèle..."
                    value={filters.search ?? ''}
                    onChange={(e) => handleSearchChange(e.target.value)}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-center lg:justify-start gap-8 fade-up fade-up-delay-6">
                <div className="stat-card">
                  <div className="stat-number">
                    {cars.length}+
                  </div>
                  <div className="stat-label">
                    Véhicules
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">
                    100%
                  </div>
                  <div className="stat-label">
                    Sécurisé
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">
                    24/7
                  </div>
                  <div className="stat-label">
                    Support
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: 3D car scene */}
            <div className="lg:w-[45%] flex flex-col items-center justify-center relative fade-up fade-up-delay-2">
              {/* 3D Car Scene */}
              <Car3DModel />
            </div>

          </div>
        </div>
      </section>
      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <LoadingSpinner size="lg" />
            <p className="text-[var(--text-secondary)] text-sm">{tCommon('loading')}</p>
          </div>
        )}

        {isError && (
          <div className="mx-auto max-w-md py-16">
            <ErrorMessage message={t('listing.noCarsFound')} onRetry={() => refetch()} />
          </div>
        )}

        {!isLoading && !isError && (
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            {/* Filter sidebar */}
            <div className="lg:w-80 lg:flex-shrink-0">
              {/* Mobile toggle */}
              <button
                type="button"
                className="mb-4 flex w-full items-center justify-between glass-panel px-4 py-4 text-sm font-semibold text-white lg:hidden hover:bg-[var(--glass-hover)] transition-all duration-300"
                onClick={() => setFiltersOpen((prev) => !prev)}
                aria-expanded={filtersOpen}
              >
                <span className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-[var(--gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                  </svg>
                  {t('filters.title')}
                </span>
                <svg
                  className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ${filtersOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`${filtersOpen ? 'block' : 'hidden'} lg:block`}>
                <FilterPanel filters={filters} onFiltersChange={setFilters} categories={categories} />
              </div>
            </div>

            {/* Car listing */}
            <div className="flex-1 min-w-0">
              {/* AI Recommendation */}
              <div className="mb-8">
                <AICarRecommendation />
              </div>

              {/* Sort bar */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <p className="text-lg font-bold text-white">
                    <span className="text-[var(--gold)]">{filteredCars.length}</span>
                    {' '}véhicule{filteredCars.length !== 1 ? 's' : ''} disponible{filteredCars.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <SortControl
                  value={filters.sort ?? 'default'}
                  onChange={(sort) => setFilters((prev) => ({ ...prev, sort }))}
                />
              </div>

              <CarGrid cars={filteredCars} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCars, deleteCar } from '../../services/carService';
import type { Car } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import BulkCarImport from '../../components/BulkCarImport';

export default function AdminCarsPage() {
  const { t } = useTranslation('admin');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [carToDelete, setCarToDelete] = useState<Car | null>(null);
  const [showBulkImport, setShowBulkImport] = useState(false);

  const { data: cars = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['cars'],
    queryFn: getCars,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      setCarToDelete(null);
    },
  });

  const handleDeleteConfirm = () => {
    if (carToDelete) {
      deleteMutation.mutate(carToDelete.id);
    }
  };

  return (
    <div className="page-content">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">{t('cars.title')}</h1>
        <div className="flex gap-3">
          <Button 
            variant="secondary" 
            onClick={() => setShowBulkImport(true)}
          >
            📥 Bulk Import
          </Button>
          <Button onClick={() => navigate('/admin/cars/new')}>
            + {t('cars.addCar')}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      ) : isError ? (
        <div className="mx-auto max-w-md py-16">
          <ErrorMessage message="Failed to load cars." onRetry={() => refetch()} />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl glass-panel border border-[var(--glass-border)]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--glass-border)]">
              <thead className="bg-[rgba(255,255,255,0.03)]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('cars.table.name')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('cars.table.model')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('cars.table.category')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('cars.table.pricePerDay')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('cars.table.availability')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('cars.table.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--glass-border)]">
                {cars.map((car) => (
                  <tr key={car.id} className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)]">
                          {car.image_url ? (
                            <img
                              src={car.image_url}
                              alt={car.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-lg">
                              🚗
                            </div>
                          )}
                        </div>
                        <span className="font-medium text-white">{car.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{car.model}</td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{car.category}</td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">
                      {car.price_per_day.toLocaleString()} MAD
                    </td>
                    <td className="px-4 py-3">
                      <Badge status={car.availability} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => navigate(`/admin/cars/${car.id}/edit`)}
                        >
                          {t('cars.editCar')}
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => setCarToDelete(car)}
                        >
                          {t('cars.deleteCar')}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {cars.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-[var(--text-muted)]">
                      No cars found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal
        isOpen={carToDelete !== null}
        onClose={() => setCarToDelete(null)}
        title={t('cars.deleteCar')}
      >
        <p className="mb-6 text-sm text-gray-600">{t('cars.deleteConfirm')}</p>
        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={() => setCarToDelete(null)}
            disabled={deleteMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            loading={deleteMutation.isPending}
            onClick={handleDeleteConfirm}
          >
            {t('cars.deleteCar')}
          </Button>
        </div>
      </Modal>

      {/* Bulk import modal */}
      <BulkCarImport
        isOpen={showBulkImport}
        onClose={() => setShowBulkImport(false)}
      />
    </div>
  );
}

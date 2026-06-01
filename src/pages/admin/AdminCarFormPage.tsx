import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCarById, createCar, updateCar } from '../../services/carService';
import { generateCarDescription } from '../../services/geminiService';
import type { CarAvailability, CarInput } from '../../types';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface FormValues {
  name: string;
  model: string;
  category: string;
  price_per_day: string;
  availability: CarAvailability;
  description: string;
}

interface FormErrors {
  name?: string;
  model?: string;
  category?: string;
  price_per_day?: string;
  availability?: string;
}

const initialValues: FormValues = {
  name: '',
  model: '',
  category: '',
  price_per_day: '',
  availability: 'available',
  description: '',
};

export default function AdminCarFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { t } = useTranslation('admin');
  const queryClient = useQueryClient();

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [generatingDesc, setGeneratingDesc] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch car data in edit mode
  const { data: car, isLoading: carLoading } = useQuery({
    queryKey: ['cars', id],
    queryFn: () => getCarById(id!),
    enabled: isEditMode,
  });

  // Populate form when car data is loaded
  useEffect(() => {
    if (car) {
      setValues({
        name: car.name,
        model: car.model,
        category: car.category,
        price_per_day: String(car.price_per_day),
        availability: car.availability,
        description: car.description ?? '',
      });
      if (car.image_url) {
        setImagePreview(car.image_url);
      }
    }
  }, [car]);

  const createMutation = useMutation({
    mutationFn: ({ data, file }: { data: CarInput; file?: File }) =>
      createCar(data, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      navigate('/admin/cars');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ data, file }: { data: Partial<CarInput>; file?: File }) =>
      updateCar(id!, data, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      navigate('/admin/cars');
    },
  });

  const isPending = createMutation.isPending || updateMutation.isPending;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!values.name.trim()) newErrors.name = 'Car name is required';
    if (!values.model.trim()) newErrors.model = 'Model is required';
    if (!values.category.trim()) newErrors.category = 'Category is required';
    if (!values.price_per_day || Number(values.price_per_day) <= 0) {
      newErrors.price_per_day = 'Price per day must be a positive number';
    }
    if (!values.availability) newErrors.availability = 'Availability is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleGenerateDescription = async () => {
    if (!values.name || !values.model || !values.category) return;
    setGeneratingDesc(true);
    try {
      const desc = await generateCarDescription(
        values.name, values.model, values.category, Number(values.price_per_day) || 0
      );
      setValues(prev => ({ ...prev, description: desc }));
    } catch {
      // silently fail
    } finally {
      setGeneratingDesc(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const carData: CarInput = {
      name: values.name.trim(),
      model: values.model.trim(),
      category: values.category.trim(),
      price_per_day: Number(values.price_per_day),
      availability: values.availability,
      description: values.description.trim() || undefined,
    };

    if (isEditMode) {
      updateMutation.mutate({ data: carData, file: imageFile ?? undefined });
    } else {
      createMutation.mutate({ data: carData, file: imageFile ?? undefined });
    }
  };

  if (isEditMode && carLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="page-content mx-auto max-w-2xl">
      <h1 className="mb-8 text-3xl font-bold text-white">
        {isEditMode ? t('cars.editCar') : t('cars.addCar')}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="rounded-2xl glass-panel p-6 border border-[var(--glass-border)]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                {t('cars.form.name')} *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 text-sm bg-[rgba(255,255,255,0.05)] text-white placeholder-[var(--text-muted)] transition-all ${
                  errors.name
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-[var(--glass-border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]'
                } focus:outline-none focus:ring-2`}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-xs text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Model */}
            <div>
              <label htmlFor="model" className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                {t('cars.form.model')} *
              </label>
              <input
                id="model"
                name="model"
                type="text"
                value={values.model}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 text-sm bg-[rgba(255,255,255,0.05)] text-white placeholder-[var(--text-muted)] transition-all ${
                  errors.model
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-[var(--glass-border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]'
                } focus:outline-none focus:ring-2`}
                aria-describedby={errors.model ? 'model-error' : undefined}
              />
              {errors.model && (
                <p id="model-error" className="mt-1 text-xs text-red-400">
                  {errors.model}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                {t('cars.form.category')} *
              </label>
              <input
                id="category"
                name="category"
                type="text"
                value={values.category}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 text-sm bg-[rgba(255,255,255,0.05)] text-white placeholder-[var(--text-muted)] transition-all ${
                  errors.category
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-[var(--glass-border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]'
                } focus:outline-none focus:ring-2`}
                aria-describedby={errors.category ? 'category-error' : undefined}
              />
              {errors.category && (
                <p id="category-error" className="mt-1 text-xs text-red-400">
                  {errors.category}
                </p>
              )}
            </div>

            {/* Price per day */}
            <div>
              <label htmlFor="price_per_day" className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                {t('cars.form.pricePerDay')} *
              </label>
              <input
                id="price_per_day"
                name="price_per_day"
                type="number"
                min="1"
                step="0.01"
                value={values.price_per_day}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 text-sm bg-[rgba(255,255,255,0.05)] text-white placeholder-[var(--text-muted)] transition-all ${
                  errors.price_per_day
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-[var(--glass-border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]'
                } focus:outline-none focus:ring-2`}
                aria-describedby={errors.price_per_day ? 'price-error' : undefined}
              />
              {errors.price_per_day && (
                <p id="price-error" className="mt-1 text-xs text-red-400">
                  {errors.price_per_day}
                </p>
              )}
            </div>

            {/* Availability */}
            <div>
              <label htmlFor="availability" className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                {t('cars.form.availability')} *
              </label>
              <select
                id="availability"
                name="availability"
                value={values.availability}
                onChange={handleChange}
                className={`w-full rounded-lg border px-3 py-2 text-sm bg-[rgba(255,255,255,0.05)] text-white transition-all ${
                  errors.availability
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-[var(--glass-border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]'
                } focus:outline-none focus:ring-2`}
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
              {errors.availability && (
                <p className="mt-1 text-xs text-red-400">{errors.availability}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="description" className="text-sm font-medium text-[var(--text-secondary)]">
                {t('cars.form.description')}
              </label>
              <button
                type="button"
                onClick={handleGenerateDescription}
                disabled={generatingDesc || !values.name || !values.model}
                className="flex items-center gap-1 text-xs text-[var(--gold)] hover:text-[var(--gold-light)] disabled:opacity-40 transition-colors"
              >
                {generatingDesc ? '🤖 Génération...' : '✨ Générer avec IA'}
              </button>
            </div>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={values.description}
              onChange={handleChange}
              className="block w-full rounded-lg border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] px-3 py-2 text-sm text-white placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
            />
          </div>

          {/* Image upload */}
          <div className="mt-5">
            <label className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
              {t('cars.form.image')}
            </label>
            <div className="flex items-start gap-4">
              {imagePreview && (
                <div className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)]">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? 'Change image' : 'Upload image'}
                </Button>
                {imageFile && (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{imageFile.name}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate('/admin/cars')}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button type="submit" loading={isPending}>
            {t('cars.form.saveButton')}
          </Button>
        </div>
      </form>
    </div>
  );
}

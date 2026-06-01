import { useState, useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCar } from '../services/carService';
import type { CarInput } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface BulkCarImportProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BulkCarImport({ isOpen, onClose }: BulkCarImportProps) {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [results, setResults] = useState<{ success: number; errors: string[] }>({ success: 0, errors: [] });

  const createMutation = useMutation({
    mutationFn: (data: CarInput) => createCar(data),
  });

  const predefinedCars: CarInput[] = [
    {
      name: "Dacia Logan",
      model: "2023",
      category: "Entrée de gamme",
      price_per_day: 320,
      availability: "available",
      description: "Voiture économique et fiable, parfaite pour les trajets urbains et les longs voyages. Spacieuse avec un coffre généreux, idéale pour les familles ou les voyageurs avec bagages.",
      image_url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop"
    },
    {
      name: "Renault Clio",
      model: "2022",
      category: "Entrée de gamme",
      price_per_day: 350,
      availability: "available",
      description: "Citadine moderne et économique, facile à conduire en ville. Équipée de la climatisation et d'un système multimédia pour votre confort.",
      image_url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
    },
    {
      name: "Peugeot 208",
      model: "2023",
      category: "Entrée de gamme",
      price_per_day: 380,
      availability: "available",
      description: "Petite voiture élégante et économe en carburant. Parfaite pour explorer les rues étroites des médinas marocaines avec style et facilité.",
      image_url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop"
    },
    {
      name: "Hyundai i10",
      model: "2022",
      category: "Entrée de gamme",
      price_per_day: 300,
      availability: "available",
      description: "Voiture compacte et maniable, idéale pour les nouveaux conducteurs. Consommation réduite et facilité de stationnement en ville.",
      image_url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop"
    },
    {
      name: "Fiat Punto",
      model: "2021",
      category: "Entrée de gamme",
      price_per_day: 330,
      availability: "available",
      description: "Citadine italienne au design attractif. Confortable pour 4 personnes avec un bon rapport qualité-prix pour vos déplacements quotidiens.",
      image_url: "https://images.unsplash.com/photo-1494976688153-d4d2529d4ca7?w=800&h=600&fit=crop"
    },
    {
      name: "Kia Picanto",
      model: "2023",
      category: "Entrée de gamme",
      price_per_day: 310,
      availability: "available",
      description: "Petite voiture moderne avec une excellente garantie. Équipements de série généreux et consommation très économique.",
      image_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    },
    {
      name: "Volkswagen Polo",
      model: "2022",
      category: "Entrée de gamme",
      price_per_day: 420,
      availability: "available",
      description: "Qualité allemande dans un format compact. Finition soignée et tenue de route excellente pour tous vos trajets.",
      image_url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop"
    },
    {
      name: "Seat Ibiza",
      model: "2023",
      category: "Entrée de gamme",
      price_per_day: 390,
      availability: "available",
      description: "Voiture jeune et dynamique avec un design sportif. Connectivité moderne et conduite agréable en toutes circonstances.",
      image_url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
    },
    {
      name: "Opel Corsa",
      model: "2022",
      category: "Entrée de gamme",
      price_per_day: 360,
      availability: "available",
      description: "Citadine européenne fiable et confortable. Idéale pour les trajets urbains avec une consommation maîtrisée.",
      image_url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop"
    },
    {
      name: "Suzuki Swift",
      model: "2023",
      category: "Entrée de gamme",
      price_per_day: 340,
      availability: "available",
      description: "Voiture légère et agile, parfaite pour la conduite en ville. Design moderne et équipements pratiques pour le quotidien.",
      image_url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop"
    },
    {
      name: "Renault Megane",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 520,
      availability: "available",
      description: "Berline familiale spacieuse et confortable. Équipée d'un système de navigation et de sièges chauffants pour un confort optimal.",
      image_url: "https://images.unsplash.com/photo-1494976688153-d4d2529d4ca7?w=800&h=600&fit=crop"
    },
    {
      name: "Peugeot 308",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 550,
      availability: "available",
      description: "Compacte haut de gamme avec finitions premium. Technologie avancée et conduite raffinée pour vos voyages d'affaires.",
      image_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    },
    {
      name: "Volkswagen Golf",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 580,
      availability: "available",
      description: "Référence des compactes premium. Qualité de construction exceptionnelle et technologies de pointe pour une expérience de conduite supérieure.",
      image_url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop"
    },
    {
      name: "Ford Focus",
      model: "2022",
      category: "Milieu de gamme",
      price_per_day: 500,
      availability: "available",
      description: "Berline américaine robuste et fiable. Coffre spacieux et conduite confortable pour les longs trajets sur autoroute.",
      image_url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
    },
    {
      name: "Hyundai Elantra",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 530,
      availability: "available",
      description: "Berline moderne au design élégant. Équipements de sécurité avancés et garantie constructeur étendue.",
      image_url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop"
    },
    {
      name: "Kia Cerato",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 510,
      availability: "available",
      description: "Berline coréenne au rapport qualité-prix excellent. Spacieuse et bien équipée avec une consommation raisonnable.",
      image_url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop"
    },
    {
      name: "Seat Leon",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 560,
      availability: "available",
      description: "Compacte sportive au caractère affirmé. Design dynamique et plaisir de conduite pour les amateurs d'automobiles.",
      image_url: "https://images.unsplash.com/photo-1494976688153-d4d2529d4ca7?w=800&h=600&fit=crop"
    },
    {
      name: "Mazda 3",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 570,
      availability: "available",
      description: "Compacte japonaise au design premium. Finitions haut de gamme et technologie Skyactiv pour une conduite efficace.",
      image_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    },
    {
      name: "Skoda Octavia",
      model: "2022",
      category: "Milieu de gamme",
      price_per_day: 540,
      availability: "available",
      description: "Berline tchèque spacieuse et pratique. Excellent rapport qualité-prix avec un coffre généreux et des équipements complets.",
      image_url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop"
    },
    {
      name: "Toyota Corolla",
      model: "2023",
      category: "Milieu de gamme",
      price_per_day: 590,
      availability: "available",
      description: "Berline hybride japonaise ultra-fiable. Consommation exceptionnelle et respect de l'environnement sans compromis sur le confort.",
      image_url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
    }
  ];

  const handleImportPredefined = async () => {
    setImporting(true);
    setProgress({ current: 0, total: predefinedCars.length });
    setResults({ success: 0, errors: [] });

    let successCount = 0;
    const errors: string[] = [];

    for (let i = 0; i < predefinedCars.length; i++) {
      const car = predefinedCars[i];
      setProgress({ current: i + 1, total: predefinedCars.length });

      try {
        await createMutation.mutateAsync(car);
        successCount++;
      } catch (error) {
        errors.push(`${car.name}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }

      // Small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 200));
    }

    setResults({ success: successCount, errors });
    setImporting(false);

    if (successCount > 0) {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
    }
  };

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const cars: CarInput[] = JSON.parse(text);

      setImporting(true);
      setProgress({ current: 0, total: cars.length });
      setResults({ success: 0, errors: [] });

      let successCount = 0;
      const errors: string[] = [];

      for (let i = 0; i < cars.length; i++) {
        const car = cars[i];
        setProgress({ current: i + 1, total: cars.length });

        try {
          await createMutation.mutateAsync(car);
          successCount++;
        } catch (error) {
          errors.push(`${car.name}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }

        await new Promise(resolve => setTimeout(resolve, 200));
      }

      setResults({ success: successCount, errors });
      setImporting(false);

      if (successCount > 0) {
        queryClient.invalidateQueries({ queryKey: ['cars'] });
      }
    } catch (error) {
      setResults({ success: 0, errors: ['Invalid JSON file'] });
      setImporting(false);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClose = () => {
    if (!importing) {
      setProgress({ current: 0, total: 0 });
      setResults({ success: 0, errors: [] });
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Import Cars in Bulk">
      <div className="space-y-6">
        {!importing && progress.total === 0 && (
          <>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Import Predefined Cars
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Import 20 predefined cars (10 entry-level, 10 mid-range) with prices between 300-800 MAD.
                </p>
                <Button onClick={handleImportPredefined} className="w-full">
                  Import 20 Predefined Cars
                </Button>
              </div>

              <div className="border-t pt-4">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Import from JSON File
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Upload a JSON file containing an array of car objects.
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleFileImport}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
            </div>
          </>
        )}

        {importing && (
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Importing cars...</span>
                <span>{progress.current} / {progress.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {!importing && (results.success > 0 || results.errors.length > 0) && (
          <div className="space-y-4">
            <div className="rounded-lg bg-green-50 p-4">
              <h4 className="text-sm font-medium text-green-800">
                Successfully imported {results.success} cars
              </h4>
            </div>

            {results.errors.length > 0 && (
              <div className="rounded-lg bg-red-50 p-4">
                <h4 className="text-sm font-medium text-red-800 mb-2">
                  {results.errors.length} errors occurred:
                </h4>
                <ul className="text-sm text-red-700 space-y-1">
                  {results.errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-end">
              <Button onClick={handleClose}>
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
import dotenv from 'dotenv';
dotenv.config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Car data - 10 entry level (300-500 MAD) and 10 medium range (500-800 MAD)
const carsData = [
  // Entry Level Cars (300-500 MAD)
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

  // Medium Range Cars (500-800 MAD)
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

async function addCars() {
  console.log('🚗 Starting to add 20 new cars...');
  
  try {
    for (let i = 0; i < carsData.length; i++) {
      const car = carsData[i];
      console.log(`Adding car ${i + 1}/20: ${car.name} ${car.model}`);
      
      const { data, error } = await supabase
        .from('cars')
        .insert(car)
        .select()
        .single();
      
      if (error) {
        console.error(`❌ Error adding ${car.name}:`, error.message);
      } else {
        console.log(`✅ Successfully added ${car.name} ${car.model} - ${car.price_per_day} MAD/day`);
      }
      
      // Small delay to avoid overwhelming the database
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    console.log('\n🎉 Finished adding cars!');
    console.log(`📊 Summary:`);
    console.log(`   • 10 Entry level cars (300-500 MAD/day)`);
    console.log(`   • 10 Medium range cars (500-800 MAD/day)`);
    console.log(`   • All cars are available for booking`);
    console.log(`   • Each car has a description and image`);
    
  } catch (error) {
    console.error('❌ Fatal error:', error.message);
  }
}

addCars();
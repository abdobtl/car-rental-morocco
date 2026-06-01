import { supabase } from '../lib/supabaseClient';

// Luxury cars from the hero carousel
const luxuryCars = [
  {
    name: 'BMW M5',
    model: 'Competition',
    category: 'Luxury',
    price_per_day: 1200,
    availability: 'available',
    description: 'La BMW M5 Competition est une berline haute performance qui combine luxe et sportivité. Avec son moteur V8 biturbo de 625 ch, elle offre des performances exceptionnelles tout en conservant le confort d\'une berline de luxe.',
    image_url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=90'
  },
  {
    name: 'Mercedes-AMG',
    model: 'GT 63 S',
    category: 'Luxury',
    price_per_day: 1400,
    availability: 'available',
    description: 'La Mercedes-AMG GT 63 S est un coupé 4 portes qui redéfinit le luxe sportif. Son moteur V8 biturbo de 630 ch et son design élégant en font l\'une des voitures les plus désirables au monde.',
    image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=90'
  },
  {
    name: 'Audi RS7',
    model: 'Sportback',
    category: 'Luxury',
    price_per_day: 1100,
    availability: 'available',
    description: 'L\'Audi RS7 Sportback combine l\'élégance d\'un coupé avec la praticité d\'une berline. Son moteur V8 biturbo de 600 ch et sa technologie quattro offrent une expérience de conduite incomparable.',
    image_url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=90'
  },
  {
    name: 'Porsche 911',
    model: 'Turbo S',
    category: 'Sport',
    price_per_day: 1600,
    availability: 'available',
    description: 'La Porsche 911 Turbo S est l\'incarnation de la perfection sportive. Avec son moteur flat-6 biturbo de 650 ch et sa transmission intégrale, elle offre des performances de supercar avec un confort quotidien.',
    image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=90'
  },
  {
    name: 'Lamborghini',
    model: 'Huracán EVO',
    category: 'Supercar',
    price_per_day: 2000,
    availability: 'available',
    description: 'La Lamborghini Huracán EVO est une supercar italienne pure. Son moteur V10 atmosphérique de 640 ch et son design spectaculaire en font un rêve devenu réalité pour tout passionné d\'automobile.',
    image_url: 'https://images.unsplash.com/photo-1544829099-b9a0c5303bea?w=1200&q=90'
  }
];

export async function addLuxuryCars() {
  try {
    console.log('Adding luxury cars to database...');
    
    for (const car of luxuryCars) {
      const { data, error } = await supabase
        .from('cars')
        .insert(car)
        .select()
        .single();
      
      if (error) {
        console.error(`Error adding ${car.name} ${car.model}:`, error.message);
      } else {
        console.log(`✅ Added ${car.name} ${car.model} (ID: ${data.id})`);
      }
    }
    
    console.log('🎉 All luxury cars added successfully!');
  } catch (error) {
    console.error('Failed to add luxury cars:', error);
  }
}

// Run the script if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  addLuxuryCars();
}
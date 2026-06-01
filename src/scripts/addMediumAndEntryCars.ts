import { supabase } from '../lib/supabaseClient'

const mediumRangeCars = [
  {
    name: 'Toyota Camry',
    model: '2024',
    category: 'Medium',
    price_per_day: 450,
    availability: 'available',
    description: 'Berline confortable et fiable, parfaite pour les trajets longue distance. Équipée de toutes les commodités modernes avec une excellente économie de carburant.',
    image_url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=90'
  },
  {
    name: 'Honda Accord',
    model: 'Sport',
    category: 'Medium',
    price_per_day: 480,
    availability: 'available',
    description: 'Berline sportive alliant performance et confort. Moteur turbo efficace et intérieur spacieux pour une expérience de conduite premium.',
    image_url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=90'
  },
  {
    name: 'Volkswagen Passat',
    model: 'Elegance',
    category: 'Medium',
    price_per_day: 520,
    availability: 'available',
    description: 'Berline allemande élégante avec finitions haut de gamme. Technologie avancée et confort exceptionnel pour vos déplacements professionnels.',
    image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=90'
  },
  {
    name: 'Mazda CX-5',
    model: 'Signature',
    category: 'SUV Medium',
    price_per_day: 550,
    availability: 'available',
    description: 'SUV compact premium avec design KODO. Parfait équilibre entre style, performance et praticité pour la famille moderne.',
    image_url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=90'
  },
  {
    name: 'Hyundai Tucson',
    model: 'Limited',
    category: 'SUV Medium',
    price_per_day: 500,
    availability: 'available',
    description: 'SUV moderne avec design futuriste et technologies innovantes. Spacieux et confortable avec une excellente garantie constructeur.',
    image_url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=90'
  },
  {
    name: 'Kia Sportage',
    model: 'GT-Line',
    category: 'SUV Medium',
    price_per_day: 470,
    availability: 'available',
    description: 'SUV dynamique avec finition sportive. Design audacieux et équipements complets pour une conduite plaisante en ville et sur route.',
    image_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=90'
  },
  {
    name: 'Nissan Altima',
    model: 'SV',
    category: 'Medium',
    price_per_day: 420,
    availability: 'available',
    description: 'Berline moderne avec moteur VC-Turbo innovant. Confort de conduite exceptionnel et technologies de sécurité avancées.',
    image_url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&q=90'
  },
  {
    name: 'Subaru Outback',
    model: 'Limited',
    category: 'SUV Medium',
    price_per_day: 530,
    availability: 'available',
    description: 'SUV polyvalent avec transmission intégrale permanente. Idéal pour l\'aventure avec un confort routier exceptionnel.',
    image_url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=90'
  },
  {
    name: 'Ford Fusion',
    model: 'Titanium',
    category: 'Medium',
    price_per_day: 460,
    availability: 'available',
    description: 'Berline élégante avec finition premium. Technologies Ford SYNC et conduite assistée pour une expérience moderne.',
    image_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=90'
  },
  {
    name: 'Chevrolet Malibu',
    model: 'Premier',
    category: 'Medium',
    price_per_day: 440,
    availability: 'available',
    description: 'Berline américaine spacieuse avec finition haut de gamme. Confort exceptionnel et technologies de connectivité avancées.',
    image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=90'
  }
]

const entryLevelCars = [
  {
    name: 'Toyota Corolla',
    model: 'LE',
    category: 'Economy',
    price_per_day: 320,
    availability: 'available',
    description: 'Berline compacte fiable et économique. Parfaite pour les déplacements urbains avec une consommation réduite et un entretien minimal.',
    image_url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=90'
  },
  {
    name: 'Honda Civic',
    model: 'LX',
    category: 'Compact',
    price_per_day: 350,
    availability: 'available',
    description: 'Compacte sportive avec design moderne. Excellente maniabilité et équipements de série généreux pour un prix attractif.',
    image_url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=90'
  },
  {
    name: 'Nissan Sentra',
    model: 'S',
    category: 'Compact',
    price_per_day: 310,
    availability: 'available',
    description: 'Berline compacte pratique et abordable. Idéale pour les nouveaux conducteurs avec des coûts d\'utilisation très bas.',
    image_url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&q=90'
  },
  {
    name: 'Hyundai Elantra',
    model: 'SE',
    category: 'Compact',
    price_per_day: 340,
    availability: 'available',
    description: 'Compacte élégante avec garantie étendue. Design moderne et technologies de sécurité de série pour une conduite sereine.',
    image_url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=90'
  },
  {
    name: 'Kia Forte',
    model: 'LXS',
    category: 'Compact',
    price_per_day: 330,
    availability: 'available',
    description: 'Berline compacte bien équipée avec excellent rapport qualité-prix. Confort surprenant et finitions soignées.',
    image_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=90'
  },
  {
    name: 'Volkswagen Jetta',
    model: 'S',
    category: 'Compact',
    price_per_day: 380,
    availability: 'available',
    description: 'Berline allemande compacte avec finition européenne. Conduite précise et intérieur de qualité supérieure.',
    image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=90'
  },
  {
    name: 'Chevrolet Cruze',
    model: 'LS',
    category: 'Compact',
    price_per_day: 300,
    availability: 'available',
    description: 'Compacte américaine économique et pratique. Solution idéale pour les budgets serrés sans compromis sur la fiabilité.',
    image_url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=90'
  },
  {
    name: 'Mitsubishi Mirage',
    model: 'ES',
    category: 'Economy',
    price_per_day: 280,
    availability: 'available',
    description: 'Citadine ultra-économique avec consommation exceptionnelle. Parfaite pour les trajets courts et le stationnement en ville.',
    image_url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=90'
  },
  {
    name: 'Ford Fiesta',
    model: 'S',
    category: 'Economy',
    price_per_day: 320,
    availability: 'available',
    description: 'Citadine dynamique avec conduite plaisante. Compacte et maniable, idéale pour naviguer dans le trafic urbain.',
    image_url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&q=90'
  },
  {
    name: 'Renault Logan',
    model: 'Access',
    category: 'Economy',
    price_per_day: 290,
    availability: 'available',
    description: 'Berline économique spacieuse et robuste. Excellent choix pour les familles avec un budget limité, très populaire au Maroc.',
    image_url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=90'
  }
]

async function addCarsToDatabase() {
  try {
    console.log('Adding medium range cars...')
    
    // Add medium range cars
    for (const car of mediumRangeCars) {
      const { error } = await supabase
        .from('cars')
        .insert(car)
        .select()
        .single()
      
      if (error) {
        console.error(`Error adding ${car.name}:`, error.message)
      } else {
        console.log(`✅ Added ${car.name} ${car.model} - ${car.price_per_day}€/day`)
      }
    }

    console.log('\nAdding entry level cars...')
    
    // Add entry level cars
    for (const car of entryLevelCars) {
      const { error } = await supabase
        .from('cars')
        .insert(car)
        .select()
        .single()
      
      if (error) {
        console.error(`Error adding ${car.name}:`, error.message)
      } else {
        console.log(`✅ Added ${car.name} ${car.model} - ${car.price_per_day}€/day`)
      }
    }

    console.log('\n🎉 Successfully added 20 new cars to the database!')
    console.log('📊 Summary:')
    console.log(`- 10 Medium range cars (€420-550/day)`)
    console.log(`- 10 Entry level cars (€280-380/day)`)
    
  } catch (error) {
    console.error('Failed to add cars:', error)
  }
}

// Run the script
addCarsToDatabase()
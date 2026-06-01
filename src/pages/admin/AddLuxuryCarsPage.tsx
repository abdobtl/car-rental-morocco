import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import Button from '../../components/ui/Button';

// Luxury cars from the hero carousel
const luxuryCars = [
  {
    name: 'BMW M5',
    model: 'Competition',
    category: 'Luxury',
    price_per_day: 1200,
    availability: 'available' as const,
    description: 'La BMW M5 Competition est une berline haute performance qui combine luxe et sportivité. Avec son moteur V8 biturbo de 625 ch, elle offre des performances exceptionnelles tout en conservant le confort d\'une berline de luxe.',
    image_url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=90'
  },
  {
    name: 'Mercedes-AMG',
    model: 'GT 63 S',
    category: 'Luxury',
    price_per_day: 1400,
    availability: 'available' as const,
    description: 'La Mercedes-AMG GT 63 S est un coupé 4 portes qui redéfinit le luxe sportif. Son moteur V8 biturbo de 630 ch et son design élégant en font l\'une des voitures les plus désirables au monde.',
    image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=90'
  },
  {
    name: 'Audi RS7',
    model: 'Sportback',
    category: 'Luxury',
    price_per_day: 1100,
    availability: 'available' as const,
    description: 'L\'Audi RS7 Sportback combine l\'élégance d\'un coupé avec la praticité d\'une berline. Son moteur V8 biturbo de 600 ch et sa technologie quattro offrent une expérience de conduite incomparable.',
    image_url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=90'
  },
  {
    name: 'Porsche 911',
    model: 'Turbo S',
    category: 'Sport',
    price_per_day: 1600,
    availability: 'available' as const,
    description: 'La Porsche 911 Turbo S est l\'incarnation de la perfection sportive. Avec son moteur flat-6 biturbo de 650 ch et sa transmission intégrale, elle offre des performances de supercar avec un confort quotidien.',
    image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=90'
  },
  {
    name: 'Lamborghini',
    model: 'Huracán EVO',
    category: 'Supercar',
    price_per_day: 2000,
    availability: 'available' as const,
    description: 'La Lamborghini Huracán EVO est une supercar italienne pure. Son moteur V10 atmosphérique de 640 ch et son design spectaculaire en font un rêve devenu réalité pour tout passionné d\'automobile.',
    image_url: 'https://images.unsplash.com/photo-1544829099-b9a0c5303bea?w=1200&q=90'
  }
];

export default function AddLuxuryCarsPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const addLuxuryCars = async () => {
    setLoading(true);
    setResults([]);
    setError(null);
    
    try {
      const newResults: string[] = [];
      
      for (const car of luxuryCars) {
        try {
          const { data, error } = await supabase
            .from('cars')
            .insert(car)
            .select()
            .single();
          
          if (error) {
            newResults.push(`❌ Error adding ${car.name} ${car.model}: ${error.message}`);
          } else {
            newResults.push(`✅ Added ${car.name} ${car.model} (ID: ${data.id})`);
          }
        } catch (err) {
          newResults.push(`❌ Failed to add ${car.name} ${car.model}: ${err instanceof Error ? err.message : 'Unknown error'}`);
        }
      }
      
      setResults(newResults);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#F8F8F6' }}>
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.12em] mb-4"
            style={{
              border: '1px solid rgba(201,168,76,0.4)',
              background: 'rgba(201,168,76,0.08)',
              color: '#C9A84C',
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Administration Système
          </div>
          
          <h1 
            className="mb-4"
            style={{ 
              fontFamily: 'Cormorant Garamond, serif', 
              fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', 
              fontWeight: 300, 
              color: '#1A1A2E',
              lineHeight: 1.1
            }}
          >
            Ajouter les voitures
            <span
              className="block italic"
              style={{ color: '#C9A84C' }}
            >
              de luxe
            </span>
          </h1>
          
          <p 
            className="mx-auto max-w-2xl"
            style={{ 
              fontFamily: 'DM Sans, sans-serif', 
              fontSize: '1rem', 
              color: 'rgba(26,26,46,0.6)',
              lineHeight: 1.6,
              fontWeight: 300,
              letterSpacing: '0.02em'
            }}
          >
            Intégrez les 5 voitures de luxe du carrousel héro dans votre base de données pour permettre aux clients de les réserver.
          </p>
        </div>

        {/* Main Content Card */}
        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', border: '1px solid #EBEBEB', boxShadow: '0 8px 40px rgba(0,0,0,0.04)' }}>
          
          {/* Cars Preview Grid */}
          <div className="p-8">
            <h2 
              className="mb-6"
              style={{ 
                fontFamily: 'DM Sans, sans-serif', 
                fontSize: '0.7rem', 
                letterSpacing: '0.12em', 
                textTransform: 'uppercase', 
                color: '#999',
                fontWeight: 500
              }}
            >
              Aperçu des véhicules
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {luxuryCars.map((car, index) => (
                <div 
                  key={index}
                  className="rounded-2xl overflow-hidden card-hover"
                  style={{ border: '1px solid #EBEBEB', background: 'white' }}
                >
                  <div className="relative">
                    <img 
                      src={car.image_url} 
                      alt={`${car.name} ${car.model}`}
                      className="w-full h-40 object-cover"
                    />
                    <div
                      className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: 'rgba(10,22,40,0.8)',
                        color: 'rgba(255,255,255,0.9)',
                        backdropFilter: 'blur(8px)',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase'
                      }}
                    >
                      {car.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 
                      style={{ 
                        fontFamily: 'Cormorant Garamond, serif', 
                        fontSize: '1.1rem', 
                        fontWeight: 500, 
                        color: '#1A1A2E',
                        lineHeight: 1.2,
                        marginBottom: '4px'
                      }}
                    >
                      {car.name} {car.model}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p 
                        style={{ 
                          fontFamily: 'DM Sans, sans-serif', 
                          fontSize: '1.1rem', 
                          color: '#C9A84C',
                          fontWeight: 600
                        }}
                      >
                        {car.price_per_day.toLocaleString()}
                        <span style={{ fontSize: '0.75rem', color: '#999', fontWeight: 400 }}> MAD/jour</span>
                      </p>
                      <div
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: '#F0FBF5',
                          color: '#0F6E56',
                          border: '1px solid #9FE1CB'
                        }}
                      >
                        Disponible
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Section */}
            <div 
              className="rounded-2xl p-6 text-center"
              style={{ 
                background: 'linear-gradient(135deg, #04091A 0%, #0A1628 60%, #0D1F3C 100%)',
                border: '1px solid rgba(201,168,76,0.2)'
              }}
            >
              <div className="mb-4">
                <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🚗</div>
                <h3 
                  className="mb-2"
                  style={{ 
                    fontFamily: 'Cormorant Garamond, serif', 
                    fontSize: '1.5rem', 
                    fontWeight: 400, 
                    color: 'white'
                  }}
                >
                  Prêt à ajouter ces véhicules ?
                </h3>
                <p 
                  style={{ 
                    fontFamily: 'DM Sans, sans-serif', 
                    fontSize: '0.9rem', 
                    color: 'rgba(255,255,255,0.7)',
                    lineHeight: 1.5
                  }}
                >
                  Cette action ajoutera les 5 voitures de luxe à votre inventaire avec toutes leurs informations.
                </p>
              </div>
              
              <Button 
                onClick={addLuxuryCars}
                loading={loading}
                size="lg"
                className="px-12 btn-shine"
                style={{
                  background: loading ? '#C9A84C' : '#C9A84C',
                  color: '#0A1628',
                  fontWeight: 600,
                  letterSpacing: '0.05em'
                }}
              >
                {loading ? 'Ajout en cours...' : 'Ajouter toutes les voitures'}
              </Button>
            </div>
          </div>

          {/* Results Section */}
          {results.length > 0 && (
            <div 
              className="border-t p-8"
              style={{ borderColor: '#F0F0F0', background: '#FAFAF8' }}
            >
              <h3 
                className="mb-4"
                style={{ 
                  fontFamily: 'DM Sans, sans-serif', 
                  fontSize: '0.7rem', 
                  letterSpacing: '0.12em', 
                  textTransform: 'uppercase', 
                  color: '#999',
                  fontWeight: 500
                }}
              >
                Résultats de l'opération
              </h3>
              <div className="space-y-3">
                {results.map((result, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 rounded-xl p-4"
                    style={{ 
                      background: result.startsWith('✅') ? '#F0FBF5' : '#FDF2F2',
                      border: `1px solid ${result.startsWith('✅') ? '#9FE1CB' : '#F7C1C1'}`
                    }}
                  >
                    <span style={{ fontSize: '1.2rem' }}>
                      {result.startsWith('✅') ? '✅' : '❌'}
                    </span>
                    <p 
                      style={{ 
                        fontFamily: 'DM Sans, sans-serif', 
                        fontSize: '0.9rem', 
                        color: result.startsWith('✅') ? '#0F6E56' : '#A32D2D',
                        fontWeight: 500
                      }}
                    >
                      {result.replace(/^[✅❌]\s*/, '')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Error Section */}
          {error && (
            <div 
              className="border-t p-8"
              style={{ borderColor: '#F0F0F0', background: '#FDF2F2' }}
            >
              <div className="flex items-center justify-center gap-3">
                <span style={{ fontSize: '2rem' }}>⚠️</span>
                <div>
                  <h3 
                    style={{ 
                      fontFamily: 'DM Sans, sans-serif', 
                      fontSize: '1rem', 
                      fontWeight: 600, 
                      color: '#A32D2D',
                      marginBottom: '4px'
                    }}
                  >
                    Erreur lors de l'opération
                  </h3>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', color: '#A32D2D' }}>
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
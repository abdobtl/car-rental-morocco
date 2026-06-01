import { useState, useEffect } from 'react';

interface CarSlide {
  id: number;
  name: string;
  image: string;
}

const cars: CarSlide[] = [
  {
    id: 1,
    name: 'Lamborghini Huracán',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
  },
  {
    id: 2,
    name: 'Ferrari F8 Tributo',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80',
  },
  {
    id: 3,
    name: 'Porsche 911 Turbo',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  },
  {
    id: 4,
    name: 'Audi RS7 Sportback',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
  },
];

export default function Car3DScene() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % cars.length);
        setIsTransitioning(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index: number) => {
    if (index !== currentIndex) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const currentCar = cars[currentIndex];

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Car image container */}
      <div className="relative w-full max-w-2xl h-96 rounded-3xl overflow-hidden glass-panel border border-[var(--glass-border)]">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(124,58,237,0.1)] to-[rgba(201,168,76,0.05)]" />

        {/* Car image with animation */}
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src={currentCar.image}
            alt={currentCar.name}
            className={`w-full h-full object-contain transition-all duration-300 ${
              isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}
            style={{
              animation: !isTransitioning ? 'float 4s ease-in-out infinite' : 'none',
              filter: 'drop-shadow(0 20px 40px rgba(201,168,76,0.3))',
            }}
          />

          {/* Glow effect under car */}
          <div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-24 rounded-full blur-3xl pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.4) 0%, transparent 70%)',
            }}
          />
        </div>
      </div>

      {/* Car name label */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">{currentCar.name}</h2>
        <p className="text-sm text-[var(--text-muted)]">Premium Luxury Vehicle</p>
      </div>

      {/* Dot pagination */}
      <div className="flex gap-3 justify-center">
        {cars.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-3 bg-[var(--gold)]'
                : 'w-3 h-3 bg-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.4)]'
            }`}
            aria-label={`Go to car ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

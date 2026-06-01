import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCars } from '../services/carService'
import { getCarRecommendations } from '../services/geminiService'

export default function AICarRecommendation() {
  const [open, setOpen] = useState(false)
  const [budget, setBudget] = useState('')
  const [purpose, setPurpose] = useState('')
  const [passengers, setPassengers] = useState('2')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const { data: cars = [] } = useQuery({ queryKey: ['cars'], queryFn: getCars })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!budget || !purpose) return
    setLoading(true)
    setResult('')
    try {
      const availableCars = cars
        .filter(c => c.availability === 'available')
        .map(c => ({ name: c.name, model: c.model, category: c.category, price_per_day: c.price_per_day }))
      const recommendation = await getCarRecommendations(Number(budget), purpose, Number(passengers), availableCars)
      setResult(recommendation)
    } catch {
      setResult('❌ Erreur lors de la génération. Veuillez réessayer.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div 
      className="glass-panel p-6 border-[var(--purple)]/30 relative overflow-hidden"
      style={{
        background: 'var(--glass)',
        boxShadow: '0 0 40px rgba(124,58,237,0.15)',
        position: 'relative',
      }}
    >
      {/* Animated shimmer effect */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(124,58,237,0.1) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 4s ease-in-out infinite',
        }}
      />
      
      <div className="flex items-center gap-4 mb-6 relative z-10">
        {/* AI Icon with purple gradient */}
        <div className="glass-panel w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[var(--purple)] to-[var(--purple-light)] border-[var(--purple)]/40">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            <circle cx="9" cy="9" r="1.5"/>
            <circle cx="15" cy="9" r="1.5"/>
            <path d="M8 13h8v1H8z"/>
          </svg>
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white mb-1">
            Recommandation IA
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Trouvez la voiture idéale selon vos besoins
          </p>
        </div>
        
        <button
          onClick={() => setOpen(!open)}
          className="btn-primary text-sm px-6 py-2"
        >
          {open ? 'Fermer' : 'Essayer'}
        </button>
      </div>

      {open && (
        <div className="space-y-6 relative z-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[var(--gold)] uppercase tracking-wider mb-2">
                Budget (MAD/jour)
              </label>
              <input
                type="number"
                value={budget}
                onChange={e => setBudget(e.target.value)}
                placeholder="Ex: 500"
                className="glass-input w-full"
                required
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-[var(--gold)] uppercase tracking-wider mb-2">
                Usage prévu
              </label>
              <select
                value={purpose}
                onChange={e => setPurpose(e.target.value)}
                className="glass-input w-full cursor-pointer"
                required
              >
                <option value="">Sélectionner...</option>
                <option value="voyage en famille">Voyage en famille</option>
                <option value="voyage d'affaires">Voyage d'affaires</option>
                <option value="road trip au Maroc">Road trip au Maroc</option>
                <option value="déplacement en ville">Déplacement en ville</option>
                <option value="aventure off-road">Aventure off-road</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-[var(--gold)] uppercase tracking-wider mb-2">
                Nombre de passagers
              </label>
              <select
                value={passengers}
                onChange={e => setPassengers(e.target.value)}
                className="glass-input w-full cursor-pointer"
              >
                <option value="1">1 personne</option>
                <option value="2">2 personnes</option>
                <option value="4">3-4 personnes</option>
                <option value="6">5-6 personnes</option>
              </select>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full glass-panel py-4 text-sm font-bold text-[var(--purple-light)] border-[var(--purple)]/40 hover:border-[var(--purple)] hover:shadow-[0_0_20px_var(--purple-glow)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-[var(--purple-light)] border-t-transparent rounded-full animate-spin" />
                  Analyse en cours...
                </span>
              ) : (
                '✨ Obtenir une recommandation'
              )}
            </button>
          </form>

          {result && (
            <div className="glass-panel p-4 border-[var(--gold)]/30 bg-[var(--gold-pale)]">
              <div className="text-sm text-[var(--text-secondary)] whitespace-pre-line leading-relaxed">
                {result}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

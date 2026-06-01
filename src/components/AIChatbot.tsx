import { useState, useRef, useEffect } from 'react'
import { chatWithGemini } from '../services/geminiService'

interface Message {
  role: 'user' | 'model'
  text: string
}

const SYSTEM_CONTEXT = `Tu es un assistant virtuel pour Car Rental Morocco, une plateforme de location de voitures au Maroc. 
Tu aides les clients à trouver la voiture idéale, répondre à leurs questions sur les réservations, les prix, les conditions de location, et les destinations au Maroc.
Réponds toujours en français de manière amicale et professionnelle. Sois concis (max 3 phrases par réponse).`

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '👋 Bonjour ! Je suis votre assistant Car Rental Morocco. Comment puis-je vous aider ?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend() {
    if (!input.trim() || loading) return

    const userMessage: Message = { role: 'user', text: input.trim() }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const contextMessages = [
        { role: 'user' as const, text: SYSTEM_CONTEXT },
        { role: 'model' as const, text: 'Compris, je suis prêt à aider les clients de Car Rental Morocco.' },
        ...newMessages,
      ]
      const response = await chatWithGemini(contextMessages)
      setMessages([...newMessages, { role: 'model', text: response }])
    } catch (err) {
      setMessages([...newMessages, { role: 'model', text: `❌ Erreur: ${err instanceof Error ? err.message : 'Inconnue'}` }])
    } finally {
      setLoading(false)
    }
  }

  // Gold car SVG icon
  const CarIcon = ({ size = 24 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M16 34 L20 22 Q21 19 24 19 L40 19 Q43 19 44 22 L48 34" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 38 Q8 34 12 34 L52 34 Q56 34 56 38 L56 44 Q56 47 53 47 L11 47 Q8 47 8 44 Z" stroke="#C9A84C" strokeWidth="2.5" fill="rgba(201,168,76,0.12)"/>
      <path d="M22 33 L25 23 L39 23 L42 33 Z" fill="rgba(201,168,76,0.2)"/>
      <circle cx="19" cy="47" r="6" stroke="#C9A84C" strokeWidth="2.5"/>
      <circle cx="19" cy="47" r="2" fill="#C9A84C" opacity="0.5"/>
      <circle cx="45" cy="47" r="6" stroke="#C9A84C" strokeWidth="2.5"/>
      <circle cx="45" cy="47" r="2" fill="#C9A84C" opacity="0.5"/>
      <path d="M13 44 Q13 38 19 38 Q25 38 25 44" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
      <path d="M39 44 Q39 38 45 38 Q51 38 51 44" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-all duration-300"
        style={{
          background: open ? '#C9A84C' : 'linear-gradient(135deg, #04091A, #0A1628)',
          border: '1px solid rgba(201,168,76,0.4)',
        }}
        aria-label="Assistant IA"
      >
        {open ? (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <CarIcon size={30} />
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
          style={{ height: '480px', background: '#F8F8F6', border: '1px solid #EBEBEB' }}
        >
          {/* Header */}
          <div
            className="px-4 py-3 flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg, #04091A 0%, #0A1628 60%, #0D1F3C 100%)', borderBottom: '1px solid rgba(201,168,76,0.2)' }}
          >
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl flex-shrink-0"
              style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)' }}
            >
              <CarIcon size={22} />
            </div>
            <div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', fontWeight: 500, color: 'white' }}>
                Assistant Car Rental
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', color: '#C9A84C', letterSpacing: '0.05em' }}>
                Propulsé par Gemini AI
              </div>
            </div>
            {/* Gold accent dot */}
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em' }}>EN LIGNE</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ background: '#F8F8F6' }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'model' && (
                  <div
                    className="flex items-center justify-center w-6 h-6 rounded-lg mr-2 flex-shrink-0 self-end mb-1"
                    style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
                  >
                    <CarIcon size={14} />
                  </div>
                )}
                <div
                  className="max-w-[75%] rounded-2xl px-3 py-2 text-sm"
                  style={msg.role === 'user' ? {
                    background: '#0A1628',
                    color: 'white',
                    borderBottomRightRadius: '4px',
                    fontFamily: 'DM Sans, sans-serif',
                    lineHeight: 1.6,
                  } : {
                    background: 'white',
                    color: '#1A1A2E',
                    border: '1px solid #EBEBEB',
                    borderBottomLeftRadius: '4px',
                    fontFamily: 'DM Sans, sans-serif',
                    lineHeight: 1.6,
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start items-end gap-2">
                <div
                  className="flex items-center justify-center w-6 h-6 rounded-lg flex-shrink-0"
                  style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}
                >
                  <CarIcon size={14} />
                </div>
                <div className="rounded-2xl rounded-bl-sm px-4 py-3" style={{ background: 'white', border: '1px solid #EBEBEB' }}>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#C9A84C', animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#C9A84C', animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#C9A84C', animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 flex gap-2" style={{ background: 'white', borderTop: '1px solid #EBEBEB' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Posez votre question..."
              className="flex-1 rounded-xl px-3 py-2 text-sm outline-none transition-all"
              style={{
                border: '1.5px solid #E5E5E5',
                fontFamily: 'DM Sans, sans-serif',
                color: '#1A1A2E',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#C9A84C'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.08)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E5E5E5'; e.currentTarget.style.boxShadow = 'none'; }}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="rounded-xl px-3 py-2 transition-all duration-200 disabled:opacity-40"
              style={{ background: '#0A1628', color: 'white' }}
              onMouseEnter={e => { if (!loading && input.trim()) (e.currentTarget as HTMLElement).style.background = '#C9A84C'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#0A1628'; }}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}

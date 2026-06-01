const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY as string
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'llama-3.3-70b-versatile'

const SYSTEM_PROMPT = `Tu es un assistant virtuel pour Car Rental Morocco, une plateforme de location de voitures au Maroc. Tu aides les clients à trouver la voiture idéale, répondre à leurs questions sur les réservations, les prix, les conditions de location, et les destinations au Maroc. Réponds toujours en français de manière amicale et professionnelle. Sois concis (max 3 phrases par réponse).`

async function callGroq(messages: { role: string; content: string }[]): Promise<string> {
  const response = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: 500,
      temperature: 0.7,
    }),
  })

  if (!response.ok) {
    const err = await response.json()
    throw new Error(err?.error?.message ?? `HTTP ${response.status}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content ?? 'Pas de réponse.'
}

/**
 * Send a chat message to Groq and get a response.
 */
export async function chatWithGemini(
  messages: { role: 'user' | 'model'; text: string }[]
): Promise<string> {
  const groqMessages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...messages.map((m) => ({
      role: m.role === 'model' ? 'assistant' : 'user',
      content: m.text,
    })),
  ]
  return callGroq(groqMessages)
}

/**
 * Generate a car description using Groq.
 */
export async function generateCarDescription(
  name: string,
  model_name: string,
  category: string,
  pricePerDay: number
): Promise<string> {
  return callGroq([
    { role: 'system', content: 'Tu es un expert en location de voitures au Maroc. Génère des descriptions attractives et professionnelles en français.' },
    { role: 'user', content: `Génère une description attractive en français pour cette voiture: Nom: ${name}, Modèle: ${model_name}, Catégorie: ${category}, Prix: ${pricePerDay} MAD/jour. 2-3 phrases maximum, sans titre.` },
  ])
}

/**
 * Get car recommendations based on user preferences.
 */
export async function getCarRecommendations(
  budget: number,
  purpose: string,
  passengers: number,
  availableCars: { name: string; model: string; category: string; price_per_day: number }[]
): Promise<string> {
  const carsList = availableCars
    .map((c) => `- ${c.name} ${c.model} (${c.category}): ${c.price_per_day} MAD/jour`)
    .join('\n')

  return callGroq([
    { role: 'system', content: 'Tu es un conseiller en location de voitures au Maroc. Réponds en français de manière concise et amicale.' },
    { role: 'user', content: `Un client cherche: budget ${budget} MAD/jour max, usage: ${purpose}, ${passengers} passagers.\n\nVoitures disponibles:\n${carsList}\n\nRecommande les 2-3 meilleures voitures avec une courte explication pour chacune.` },
  ])
}

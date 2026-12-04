import { YOUTUBE_KEY, YOUTUBE_URL } from '../config'

// Cerca il trailer su YouTube e restituisce il codice del video (o null)
export const findTrailer = async (title, year) => {
  if (!YOUTUBE_KEY) {
    throw new Error('Chiave YouTube mancante: aggiungi VITE_YOUTUBE_KEY nel file .env.local')
  }

  const params = new URLSearchParams({
    key: YOUTUBE_KEY,
    part: 'snippet',
    q: `${title} ${year} trailer`,
    type: 'video',
    videoEmbeddable: 'true', // solo video che si possono mostrare nell'iframe
    maxResults: '1',
  })

  const response = await fetch(`${YOUTUBE_URL}?${params}`)
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error?.message || `Errore di YouTube (${response.status})`)
  }
  return data.items?.[0]?.id?.videoId || null
}

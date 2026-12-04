import { COMMENTS_URL, STRIVE_TOKEN } from '../config'

// Intestazioni con il token, richieste da ogni chiamata
const getHeaders = () => {
  if (!STRIVE_TOKEN) {
    throw new Error('Token mancante: aggiungi VITE_STRIVE_TOKEN nel file .env.local')
  }
  return {
    Authorization: `Bearer ${STRIVE_TOKEN}`,
    'Content-Type': 'application/json',
  }
}

const handleResponse = async (response) => {
  if (!response.ok) throw new Error(`Errore del server recensioni (${response.status})`)
  return response.json()
}

// Recensioni di un film
export const getComments = async (elementId) => {
  const response = await fetch(COMMENTS_URL + elementId, { headers: getHeaders() })
  return handleResponse(response)
}

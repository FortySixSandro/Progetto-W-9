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

// Nuova recensione: { comment, rate, elementId }
export const postComment = async (review) => {
  const response = await fetch(COMMENTS_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(review),
  })
  return handleResponse(response)
}

// Elimina una recensione (solo le proprie)
export const deleteComment = async (commentId) => {
  const response = await fetch(COMMENTS_URL + commentId, {
    method: 'DELETE',
    headers: getHeaders(),
  })
  if (!response.ok) {
    throw new Error(`Non puoi eliminare questa recensione: puoi cancellare solo le tue (${response.status})`)
  }
  return response.json()
}

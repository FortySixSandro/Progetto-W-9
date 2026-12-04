import { OMDB_URL, OMDB_KEY } from '../config'

// Cerca titoli su OMDb e restituisce sempre una lista
export const searchMovies = async (query, type) => {
  const params = new URLSearchParams({ apikey: OMDB_KEY, s: query })
  if (type) params.append('type', type)

  const response = await fetch(`${OMDB_URL}?${params}`)
  // se la risposta non è leggibile, data resta vuoto
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.Error || `Errore del server OMDb (${response.status})`)
  }
  // OMDb a volte segnala l'errore dentro la risposta
  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!') return [] // nessun risultato
    if (data.Error === 'Too many results.') {
      throw new Error('Troppi risultati: scrivi qualche lettera in più')
    }
    throw new Error(data.Error)
  }
  return data.Search
}

// Tutte le informazioni di un film, cercato con il suo codice IMDb
export const getMovieDetails = async (imdbID) => {
  const params = new URLSearchParams({ apikey: OMDB_KEY, i: imdbID, plot: 'short' })

  const response = await fetch(`${OMDB_URL}?${params}`)
  const data = await response.json().catch(() => ({}))

  if (!response.ok || data.Response === 'False') {
    throw new Error(data.Error || `Errore del server OMDb (${response.status})`)
  }
  return data
}

// Indirizzo e chiave di OMDb
export const OMDB_URL = 'https://www.omdbapi.com/'
export const OMDB_KEY = import.meta.env.VITE_OMDB_KEY || 'f729fb93'

// Indirizzo e token delle recensioni (Strive School)
export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'
export const STRIVE_TOKEN = import.meta.env.VITE_STRIVE_TOKEN || ''

// Ricerca dei trailer su YouTube (YouTube Data API)
export const YOUTUBE_URL = 'https://www.googleapis.com/youtube/v3/search'
export const YOUTUBE_KEY = import.meta.env.VITE_YOUTUBE_KEY || ''

// Saghe mostrate in home
export const SAGAS = [
  { title: 'Il Signore degli Anelli', query: 'lord of the rings' },
  { title: 'Harry Potter', query: 'harry potter' },
  { title: 'Star Wars', query: 'star wars' },
]

// Locandine per ogni galleria
export const MOVIES_PER_GALLERY = 6

// Ricerca in tempo reale: lettere minime e pausa (in millisecondi) prima di cercare
export const MIN_SEARCH_LENGTH = 3
export const SEARCH_DELAY = 400

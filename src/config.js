// Indirizzo e chiave di OMDb
export const OMDB_URL = 'https://www.omdbapi.com/'
export const OMDB_KEY = import.meta.env.VITE_OMDB_KEY || 'f729fb93'

// Saghe mostrate in home
export const SAGAS = [
  { title: 'Harry Potter', query: 'harry potter' },
  { title: 'Il Signore degli Anelli', query: 'lord of the rings' },
  { title: 'Star Wars', query: 'star wars' },
]

// Locandine per ogni galleria
export const MOVIES_PER_GALLERY = 6

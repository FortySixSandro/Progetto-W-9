import { FaRegHeart } from 'react-icons/fa'
import MovieGrid from './MovieGrid'

// Pagina "My List": tutti i film preferiti
const MyList = ({ favorites, onSelectMovie, favoriteIds, onToggleFavorite }) => (
  <section className="gallery">
    <h1 className="page-title mb-3 mb-md-4">My List</h1>

    {favorites.length === 0 ? (
      <p className="text-secondary">
        Nessun film nei preferiti. Clicca il cuoricino <FaRegHeart /> su una locandina per aggiungerlo qui.
      </p>
    ) : (
      <MovieGrid
        movies={favorites}
        onSelectMovie={onSelectMovie}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    )}
  </section>
)

export default MyList

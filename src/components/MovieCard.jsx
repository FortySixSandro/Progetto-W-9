import { FaHeart, FaRegHeart } from 'react-icons/fa'

// Una singola locandina, con il cuoricino dei preferiti
const MovieCard = ({ movie, onSelect, isFavorite, onToggleFavorite }) => (
  <div className="movie-card-wrap">
    <button type="button" className="movie-card" onClick={() => onSelect(movie)} title={movie.Title}>
      {/* titolo di riserva, visibile solo se manca l'immagine */}
      <span className="movie-card-fallback">
        {movie.Title} <small>({movie.Year})</small>
      </span>
      {movie.Poster !== 'N/A' && (
        <img
          src={movie.Poster}
          alt={movie.Title}
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      )}
    </button>

    {/* cuoricino in alto a destra: aggiunge o toglie dai preferiti */}
    <button
      type="button"
      className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
      onClick={() => onToggleFavorite(movie)}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
      title={isFavorite ? 'Togli dai preferiti' : 'Aggiungi ai preferiti'}
    >
      {isFavorite ? <FaHeart /> : <FaRegHeart />}
    </button>
  </div>
)

export default MovieCard

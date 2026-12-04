// Una singola locandina
const MovieCard = ({ movie }) => (
  <div className="movie-card" title={movie.Title}>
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
  </div>
)

export default MovieCard

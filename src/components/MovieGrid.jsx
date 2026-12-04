import { Col, Row } from 'react-bootstrap'
import MovieCard from './MovieCard'

// Griglia di locandine: 2 per riga su telefono, 4 su tablet, 6 su desktop
const MovieGrid = ({ movies, onSelectMovie, favoriteIds, onToggleFavorite }) => (
  <Row className="g-2">
    {movies.map((movie) => (
      <Col xs={6} md={3} lg={2} key={movie.imdbID}>
        <MovieCard
          movie={movie}
          onSelect={onSelectMovie}
          isFavorite={favoriteIds.includes(movie.imdbID)}
          onToggleFavorite={onToggleFavorite}
        />
      </Col>
    ))}
  </Row>
)

export default MovieGrid

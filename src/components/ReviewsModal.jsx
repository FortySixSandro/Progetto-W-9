import { Modal } from 'react-bootstrap'
import MovieDetails from './MovieDetails'
import CommentArea from './CommentArea'

// Finestra del film: informazioni e recensioni, aperta quando c'è un film scelto
const ReviewsModal = ({ movie, onHide }) => (
  <Modal show={Boolean(movie)} onHide={onHide} size="lg" centered scrollable>
    {movie && (
      <>
        <Modal.Header closeButton>
          <Modal.Title className="fs-5">
            {movie.Title} <span className="text-secondary fs-6">({movie.Year})</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* cambiando film, informazioni e recensioni ripartono da zero */}
          <MovieDetails key={`info-${movie.imdbID}`} movie={movie} />
          <hr />
          <CommentArea key={movie.imdbID} elementId={movie.imdbID} />
        </Modal.Body>
      </>
    )}
  </Modal>
)

export default ReviewsModal

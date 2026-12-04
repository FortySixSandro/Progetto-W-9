import { Modal } from 'react-bootstrap'
import CommentArea from './CommentArea'

// Finestra delle recensioni: aperta quando c'è un film scelto
const ReviewsModal = ({ movie, onHide }) => (
  <Modal show={Boolean(movie)} onHide={onHide} centered scrollable>
    {movie && (
      <>
        <Modal.Header closeButton>
          <Modal.Title className="fs-5">
            {movie.Title} <span className="text-secondary fs-6">({movie.Year})</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* cambiando film, le recensioni ripartono da zero */}
          <CommentArea key={movie.imdbID} elementId={movie.imdbID} />
        </Modal.Body>
      </>
    )}
  </Modal>
)

export default ReviewsModal

import { Button, ListGroup } from 'react-bootstrap'
import { FaTrash } from 'react-icons/fa'
import Stars from './Stars'

const CommentList = ({ comments, onDelete }) => {
  if (comments.length === 0) {
    return <p className="text-secondary">Ancora nessuna recensione. Scrivi la prima!</p>
  }
  return (
    <ListGroup variant="flush">
      {comments.map((c) => (
        <ListGroup.Item key={c._id} className="d-flex justify-content-between align-items-start gap-2 px-0">
          <div className="review-body">
            <Stars rate={Number(c.rate)} />
            <p className="mb-1 mt-1">{c.comment}</p>
            <small className="text-secondary">{c.author}</small>
          </div>
          <Button variant="outline-danger" size="sm" onClick={() => onDelete(c._id)} aria-label="Elimina recensione">
            <FaTrash />
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default CommentList

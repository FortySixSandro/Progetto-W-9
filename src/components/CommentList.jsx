import { ListGroup } from 'react-bootstrap'
import { FaStar, FaRegStar } from 'react-icons/fa'

// 5 stelle, piene fino al voto
const Stars = ({ rate }) => (
  <span className="text-warning" aria-label={`Voto ${rate} su 5`}>
    {[1, 2, 3, 4, 5].map((n) => (n <= Number(rate) ? <FaStar key={n} /> : <FaRegStar key={n} />))}
  </span>
)

const CommentList = ({ comments }) => {
  if (comments.length === 0) {
    return <p className="text-secondary">Ancora nessuna recensione. Scrivi la prima!</p>
  }
  return (
    <ListGroup variant="flush">
      {comments.map((c) => (
        <ListGroup.Item key={c._id} className="px-0">
          <Stars rate={c.rate} />
          <p className="mb-1 mt-1">{c.comment}</p>
          <small className="text-secondary">{c.author}</small>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default CommentList

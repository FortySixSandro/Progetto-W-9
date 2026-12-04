import { Component } from 'react'
import { Button, Form } from 'react-bootstrap'
import { FaStar, FaRegStar } from 'react-icons/fa'
import { postComment } from '../services/comments'
import ErrorAlert from './ErrorAlert'

// testo mostrato accanto alle stelle
const RATE_LABELS = ['Scegli un voto', 'Pessimo', 'Scarso', 'Nella media', 'Buono', 'Capolavoro']

// Form per scrivere una recensione
class AddComment extends Component {
  state = {
    review: { comment: '', rate: 0 }, // 0 = voto non ancora scelto
    hoverRate: 0, // stella sotto il mouse
    isSending: false,
    error: null,
  }

  handleChange = (field, value) => {
    // cambia solo il campo modificato, il resto resta uguale
    this.setState({ review: { ...this.state.review, [field]: value } })
  }

  handleSubmit = async (e) => {
    e.preventDefault()
    if (this.state.review.rate === 0) {
      this.setState({ error: 'Scegli un voto cliccando sulle stelle' })
      return
    }
    this.setState({ isSending: true, error: null })
    try {
      await postComment({ ...this.state.review, elementId: this.props.elementId })
      this.setState({ review: { comment: '', rate: 0 }, isSending: false })
      this.props.onCommentAdded() // aggiorna la lista
    } catch (error) {
      this.setState({ error: error.message, isSending: false })
    }
  }

  render() {
    const { review, hoverRate, isSending, error } = this.state
    // con il mouse sopra si vede l'anteprima, altrimenti il voto scelto
    const shownRate = hoverRate || review.rate

    return (
      <Form onSubmit={this.handleSubmit}>
        <h3 className="fs-6 text-uppercase text-secondary mb-3">Aggiungi una recensione</h3>
        {error && <ErrorAlert message={error} />}

        <div className="d-flex align-items-center gap-2 mb-2" onMouseLeave={() => this.setState({ hoverRate: 0 })}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className="star-btn"
              aria-label={`Voto ${n}`}
              onClick={() => this.handleChange('rate', n)}
              onMouseEnter={() => this.setState({ hoverRate: n })}
            >
              {n <= shownRate ? <FaStar /> : <FaRegStar />}
            </button>
          ))}
          <span className="small text-warning">{RATE_LABELS[shownRate]}</span>
        </div>

        <Form.Group className="mb-2" controlId="review-text">
          <Form.Label className="visually-hidden">Testo</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            placeholder="Cosa ne pensi?"
            required
            value={review.comment}
            onChange={(e) => this.handleChange('comment', e.target.value)}
          />
        </Form.Group>

        <div className="text-end">
          <Button type="submit" variant="danger" disabled={isSending}>
            {isSending ? 'Invio...' : 'Invia'}
          </Button>
        </div>
      </Form>
    )
  }
}

export default AddComment

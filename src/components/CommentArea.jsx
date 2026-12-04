import { Component } from 'react'
import { deleteComment, getComments } from '../services/comments'
import RatingSummary from './RatingSummary'
import CommentList from './CommentList'
import AddComment from './AddComment'
import Loader from './Loader'
import ErrorAlert from './ErrorAlert'

// Recensioni di un film: le carica, le aggiunge e le elimina
class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: true,
    error: null,
    deleteError: null, // errore dell'eliminazione: la lista resta visibile
  }

  componentDidMount() {
    this.loadComments()
  }

  loadComments = async () => {
    this.setState({ isLoading: true, error: null })
    try {
      const comments = await getComments(this.props.elementId)
      this.setState({ comments, isLoading: false })
    } catch (error) {
      this.setState({ error: error.message, isLoading: false })
    }
  }

  handleDelete = async (commentId) => {
    this.setState({ deleteError: null })
    try {
      await deleteComment(commentId)
      this.loadComments() // lista aggiornata
    } catch (error) {
      this.setState({ deleteError: error.message })
    }
  }

  render() {
    const { comments, isLoading, error, deleteError } = this.state
    return (
      <div>
        <h3 className="fs-6 text-uppercase text-secondary mb-3">Recensioni</h3>
        {deleteError && <ErrorAlert message={deleteError} />}
        {isLoading && <Loader text="Carico le recensioni..." />}
        {!isLoading && error && <ErrorAlert message={error} onRetry={this.loadComments} />}
        {!isLoading && !error && (
          <>
            <RatingSummary comments={comments} />
            <CommentList comments={comments} onDelete={this.handleDelete} />
          </>
        )}

        <hr />
        <AddComment elementId={this.props.elementId} onCommentAdded={this.loadComments} />
      </div>
    )
  }
}

export default CommentArea

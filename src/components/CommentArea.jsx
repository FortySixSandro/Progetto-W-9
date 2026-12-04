import { Component } from 'react'
import { getComments } from '../services/comments'
import CommentList from './CommentList'
import Loader from './Loader'
import ErrorAlert from './ErrorAlert'

// Recensioni di un film: le carica e le passa alla lista
class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: true,
    error: null,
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

  render() {
    const { comments, isLoading, error } = this.state
    return (
      <div>
        <h3 className="fs-6 text-uppercase text-secondary mb-3">Recensioni</h3>
        {isLoading && <Loader text="Carico le recensioni..." />}
        {!isLoading && error && <ErrorAlert message={error} onRetry={this.loadComments} />}
        {!isLoading && !error && <CommentList comments={comments} />}
      </div>
    )
  }
}

export default CommentArea

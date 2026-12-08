import { Component } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config.js'
import CommentList from './CommentList.jsx'
import AddComment from './AddComment.jsx'

class CommentArea extends Component {
  state = {
    comments: [],
    loading: false,
    error: ''
  }

  componentDidMount() {
    this.fetchComments()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.fetchComments()
    }
  }

  fetchComments = async () => {
    if (!this.props.asin) {
      this.setState({ comments: [], loading: false, error: '' })
      return
    }
    this.setState({ loading: true, error: '' })
    try {
      const response = await fetch(COMMENTS_URL + this.props.asin, { headers: authHeaders() })
      if (response.status === 401 || response.status === 403) {
        throw new Error('Token di autorizzazione non valido o mancante')
      }
      if (!response.ok) {
        throw new Error('Errore nel recupero delle recensioni')
      }
      const comments = await response.json()
      this.setState({ comments, loading: false })
    } catch (err) {
      this.setState({ error: err.message, loading: false, comments: [] })
    }
  }

  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, { method: 'DELETE', headers: authHeaders() })
      if (!response.ok) {
        throw new Error('Impossibile eliminare la recensione')
      }
      this.setState(prev => ({ comments: prev.comments.filter(c => c._id !== id) }))
    } catch (err) {
      this.setState({ error: err.message })
    }
  }

  render() {
    const { comments, loading, error } = this.state

    return (
      <div className="comment-area">
        <h5>Recensioni</h5>
        {loading && <Spinner animation="border" size="sm" />}
        {error && <Alert variant="danger">{error}</Alert>}
        {this.props.asin ? (
          <>
            <CommentList comments={comments} onDelete={this.deleteComment} />
            <AddComment asin={this.props.asin} onAdded={this.fetchComments} />
          </>
        ) : (
          <p className="text-secondary">Seleziona un libro per vedere e scrivere le recensioni.</p>
        )}
      </div>
    )
  }
}

export default CommentArea

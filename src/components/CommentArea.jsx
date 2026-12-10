import { useEffect, useState } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config.js'
import CommentList from './CommentList.jsx'
import AddComment from './AddComment.jsx'

const CommentArea = ({ asin }) => {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let attivo = true
    const fetchComments = async () => {
      if (!asin) {
        setComments([])
        setLoading(false)
        setError('')
        return
      }
      setLoading(true)
      setError('')
      try {
        const response = await fetch(COMMENTS_URL + asin, { headers: authHeaders() })
        if (response.status === 401 || response.status === 403) {
          throw new Error('Token di autorizzazione non valido o mancante')
        }
        if (!response.ok) {
          throw new Error('Errore nel recupero delle recensioni')
        }
        const data = await response.json()
        if (attivo) setComments(data)
      } catch (err) {
        if (attivo) {
          setError(err.message)
          setComments([])
        }
      } finally {
        if (attivo) setLoading(false)
      }
    }
    fetchComments()
    return () => {
      attivo = false
    }
  }, [asin])

  const addComment = (nuovo) => {
    setComments(prev => [...prev, nuovo])
  }

  const deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, { method: 'DELETE', headers: authHeaders() })
      if (!response.ok) {
        throw new Error('Impossibile eliminare la recensione')
      }
      setComments(prev => prev.filter(c => c._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="comment-area">
      <h5>Recensioni</h5>
      {loading && <Spinner animation="border" size="sm" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {asin ? (
        <>
          <CommentList comments={comments} onDelete={deleteComment} />
          <AddComment asin={asin} onAdded={addComment} />
        </>
      ) : (
        <p className="text-secondary">Seleziona un libro per vedere e scrivere le recensioni.</p>
      )}
    </div>
  )
}

export default CommentArea

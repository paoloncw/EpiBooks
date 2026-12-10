import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config.js'

const AddComment = ({ asin, onAdded }) => {
  const [comment, setComment] = useState('')
  const [rate, setRate] = useState('5')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    setSuccess(false)
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          comment: comment,
          rate: rate,
          elementId: asin
        })
      })
      if (response.status === 401 || response.status === 403) {
        throw new Error('Token di autorizzazione non valido o mancante')
      }
      if (!response.ok) {
        throw new Error('Errore nel salvataggio della recensione')
      }
      const nuovo = await response.json()
      setComment('')
      setRate('5')
      setSending(false)
      setSuccess(true)
      onAdded(nuovo)
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="comment"
          value={comment}
          onChange={(e) => {
            setComment(e.target.value)
            setSuccess(false)
          }}
          required
        />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Voto</Form.Label>
        <Form.Select
          name="rate"
          value={rate}
          onChange={(e) => {
            setRate(e.target.value)
            setSuccess(false)
          }}
        >
          {[1, 2, 3, 4, 5].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </Form.Select>
      </Form.Group>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">Recensione salvata!</Alert>}
      <Button type="submit" variant="dark" disabled={sending}>
        {sending ? 'Invio...' : 'Invia recensione'}
      </Button>
    </Form>
  )
}

export default AddComment

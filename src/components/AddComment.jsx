import { Component } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config.js'

class AddComment extends Component {
  state = {
    comment: '',
    rate: '5',
    sending: false,
    error: '',
    success: false
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState({ [name]: value, success: false })
  }

  handleSubmit = async (e) => {
    e.preventDefault()
    this.setState({ sending: true, error: '', success: false })
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          comment: this.state.comment,
          rate: this.state.rate,
          elementId: this.props.asin
        })
      })
      if (response.status === 401 || response.status === 403) {
        throw new Error('Token di autorizzazione non valido o mancante')
      }
      if (!response.ok) {
        throw new Error('Errore nel salvataggio della recensione')
      }
      this.setState({ comment: '', rate: '5', sending: false, success: true })
      this.props.onAdded()
    } catch (err) {
      this.setState({ error: err.message, sending: false })
    }
  }

  render() {
    const { comment, rate, sending, error, success } = this.state

    return (
      <Form onSubmit={this.handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="comment"
            value={comment}
            onChange={this.handleChange}
            required
          />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Voto</Form.Label>
          <Form.Select name="rate" value={rate} onChange={this.handleChange}>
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
}

export default AddComment

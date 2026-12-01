import { Component } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import libri from '../data/fantasy.json'

class BookList extends Component {
  // stato: l'elenco dei libri, che cambia quando premo un bottone di ordinamento
  state = { libri: libri }

  // [...prev.libri] crea una copia: sort() cambia l'array su cui lavora, e lo stato non va modificato direttamente
  ordinaPerTitolo = () => {
    this.setState(prev => ({
      libri: [...prev.libri].sort((a, b) => a.title.localeCompare(b.title))
    }))
  }

  ordinaPrezzoCrescente = () => {
    this.setState(prev => ({
      libri: [...prev.libri].sort((a, b) => a.price - b.price)
    }))
  }

  ordinaPrezzoDecrescente = () => {
    this.setState(prev => ({
      libri: [...prev.libri].sort((a, b) => b.price - a.price)
    }))
  }

  render() {
    return (
      <Container>
        <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
          <Button variant="outline-dark" onClick={this.ordinaPerTitolo}>Titolo</Button>
          <Button variant="outline-dark" onClick={this.ordinaPrezzoCrescente}>Prezzo crescente</Button>
          <Button variant="outline-dark" onClick={this.ordinaPrezzoDecrescente}>Prezzo decrescente</Button>
        </div>
        <Row>
          {this.state.libri.map(libro => (
            <Col xs={6} md={3} key={libro.asin} className="mb-4">
              <img src={libro.img} alt={libro.title} className="copertina w-100 rounded shadow-sm" />
              <p className="titolo-libro mt-2 mb-0" title={libro.title}>{libro.title}</p>
              <small className="text-secondary">{libro.price} €</small>
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}

export default BookList

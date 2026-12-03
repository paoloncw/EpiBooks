import { Component } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import libri from '../data/fantasy.json'
import SearchBar from './SearchBar.jsx'
import SingleBook from './SingleBook.jsx'
import CommentArea from './CommentArea.jsx'

class BookList extends Component {
  state = {
    libri: libri,
    filtri: { ricerca: '', prezzoMax: '' },
    selezionato: null
  }

  selezionaLibro = (asin) => {
    this.setState({ selezionato: asin })
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState(prev => ({
      filtri: { ...prev.filtri, [name]: value }
    }))
  }

  resetFiltri = () => {
    this.setState({ filtri: { ricerca: '', prezzoMax: '' } })
  }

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
    const { ricerca, prezzoMax } = this.state.filtri

    const libriFiltrati = this.state.libri.filter(libro =>
      libro.title.toLowerCase().includes(ricerca.toLowerCase()) &&
      (prezzoMax === '' || libro.price <= Number(prezzoMax))
    )

    return (
      <Container>
        <SearchBar ricerca={ricerca} prezzoMax={prezzoMax} onChange={this.handleChange} />

        <div className="d-flex flex-wrap gap-2 justify-content-center mb-3">
          <Button variant="outline-dark" onClick={this.ordinaPerTitolo}>Titolo</Button>
          <Button variant="outline-dark" onClick={this.ordinaPrezzoCrescente}>Prezzo crescente</Button>
          <Button variant="outline-dark" onClick={this.ordinaPrezzoDecrescente}>Prezzo decrescente</Button>
          <Button variant="outline-secondary" onClick={this.resetFiltri}>Azzera filtri</Button>
        </div>

        <p className="text-center text-secondary">{libriFiltrati.length} libri trovati</p>

        <Row>
          <Col md={8}>
            <Row>
              {libriFiltrati.map(libro => (
                <SingleBook
                  key={libro.asin}
                  libro={libro}
                  selected={this.state.selezionato === libro.asin}
                  onSelect={this.selezionaLibro}
                />
              ))}
            </Row>
          </Col>
          <Col md={4}>
            {this.state.selezionato ? (
              <CommentArea asin={this.state.selezionato} />
            ) : (
              <p className="text-secondary">Seleziona un libro per vedere e scrivere le recensioni.</p>
            )}
          </Col>
        </Row>

        {libriFiltrati.length === 0 && (
          <p className="text-center my-5">Nessun libro corrisponde alla ricerca.</p>
        )}
      </Container>
    )
  }
}

export default BookList

import { useState } from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import elencoLibri from '../data/fantasy.json'
import SearchBar from './SearchBar.jsx'
import SingleBook from './SingleBook.jsx'
import CommentArea from './CommentArea.jsx'

const BookList = () => {
  const [libri, setLibri] = useState(elencoLibri)
  const [filtri, setFiltri] = useState({ ricerca: '', prezzoMax: '' })
  const [selezionato, setSelezionato] = useState(null)

  const selezionaLibro = (asin) => {
    setSelezionato(asin)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFiltri(prev => ({ ...prev, [name]: value }))
  }

  const resetFiltri = () => {
    setFiltri({ ricerca: '', prezzoMax: '' })
  }

  const ordinaPerTitolo = () => {
    setLibri(prev => [...prev].sort((a, b) => a.title.localeCompare(b.title)))
  }

  const ordinaPrezzoCrescente = () => {
    setLibri(prev => [...prev].sort((a, b) => a.price - b.price))
  }

  const ordinaPrezzoDecrescente = () => {
    setLibri(prev => [...prev].sort((a, b) => b.price - a.price))
  }

  const { ricerca, prezzoMax } = filtri

  const libriFiltrati = libri.filter(libro =>
    libro.title.toLowerCase().includes(ricerca.toLowerCase()) &&
    (prezzoMax === '' || libro.price <= Number(prezzoMax))
  )

  return (
    <Container>
      <SearchBar ricerca={ricerca} prezzoMax={prezzoMax} onChange={handleChange} />

      <div className="d-flex flex-wrap gap-2 justify-content-center mb-3">
        <Button variant="outline-dark" onClick={ordinaPerTitolo}>Titolo</Button>
        <Button variant="outline-dark" onClick={ordinaPrezzoCrescente}>Prezzo crescente</Button>
        <Button variant="outline-dark" onClick={ordinaPrezzoDecrescente}>Prezzo decrescente</Button>
        <Button variant="outline-secondary" onClick={resetFiltri}>Azzera filtri</Button>
      </div>

      <p className="text-center text-secondary">{libriFiltrati.length} libri trovati</p>

      <Row>
        <Col md={8}>
          <Row>
            {libriFiltrati.map(libro => (
              <SingleBook
                key={libro.asin}
                libro={libro}
                selected={selezionato === libro.asin}
                onSelect={selezionaLibro}
              />
            ))}
          </Row>
        </Col>
        <Col md={4}>
          <CommentArea asin={selezionato} />
        </Col>
      </Row>

      {libriFiltrati.length === 0 && (
        <p className="text-center my-5">Nessun libro corrisponde alla ricerca.</p>
      )}
    </Container>
  )
}

export default BookList

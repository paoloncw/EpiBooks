import { Col, Form, Row } from 'react-bootstrap'

const SearchBar = ({ ricerca, prezzoMax, onChange }) => (
  <Row className="g-3 mb-4">
    <Col xs={12} md={8}>
      <Form.Control
        type="text"
        name="ricerca"
        placeholder="Cerca per titolo..."
        value={ricerca}
        onChange={onChange}
      />
    </Col>
    <Col xs={12} md={4}>
      <Form.Control
        type="number"
        name="prezzoMax"
        placeholder="Prezzo massimo (€)"
        min="0"
        value={prezzoMax}
        onChange={onChange}
      />
    </Col>
  </Row>
)

export default SearchBar

import { Col } from 'react-bootstrap'

const SingleBook = ({ libro, selected, onSelect }) => (
  <Col xs={6} md={4} lg={3} className="mb-4">
    <img
      src={libro.img}
      alt={libro.title}
      onClick={() => onSelect(libro.asin)}
      className={`copertina w-100 rounded shadow-sm ${selected ? 'selezionato' : ''}`}
    />
    <p className="titolo-libro mt-2 mb-0" title={libro.title}>{libro.title}</p>
    <small className="text-secondary">{libro.price} €</small>
  </Col>
)

export default SingleBook

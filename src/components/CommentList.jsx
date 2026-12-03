import { Button, ListGroup } from 'react-bootstrap'

const CommentList = ({ comments, onDelete }) => (
  <ListGroup className="mb-3">
    {comments.length === 0 && (
      <ListGroup.Item className="text-secondary">Nessuna recensione per questo libro.</ListGroup.Item>
    )}
    {comments.map(c => (
      <ListGroup.Item key={c._id} className="d-flex justify-content-between align-items-start gap-2">
        <div>
          <div>{'★'.repeat(Number(c.rate))}{'☆'.repeat(5 - Number(c.rate))}</div>
          <div>{c.comment}</div>
          <small className="text-secondary">{c.author}</small>
        </div>
        <Button variant="outline-danger" size="sm" onClick={() => onDelete(c._id)}>
          Elimina
        </Button>
      </ListGroup.Item>
    ))}
  </ListGroup>
)

export default CommentList

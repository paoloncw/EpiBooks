import { Container, Nav, Navbar } from 'react-bootstrap'

const MyNavbar = () => (
  <Navbar bg="dark" data-bs-theme="dark" expand="lg">
    <Container>
      <Navbar.Brand href="#home">EpiBooks</Navbar.Brand>
      <Navbar.Toggle aria-controls="menu-principale" />
      <Navbar.Collapse id="menu-principale">
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#about">About</Nav.Link>
          <Nav.Link href="#browse">Browse</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNavbar

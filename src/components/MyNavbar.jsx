import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { FaBell, FaUser } from 'react-icons/fa'

const LINKS = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List']

// Barra in alto: riceve tutti i dati da App
const MyNavbar = ({ searchValue, onSearchChange, onSearchSubmit, onLogoClick }) => (
  <Navbar expand="lg" variant="dark" className="netflix-navbar">
    <Container fluid className="page-padding">
      <Navbar.Brand
        href="/"
        className="netflix-logo"
        onClick={(e) => {
          e.preventDefault() // la pagina non si ricarica
          onLogoClick()
        }}
      >
        NETFLIX
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="main-navbar" />

      <Navbar.Collapse id="main-navbar">
        {/* link solo grafici */}
        <Nav className="me-auto">
          {LINKS.map((link) => (
            <Nav.Link key={link} className={link === 'TV Shows' ? 'active' : ''}>
              {link}
            </Nav.Link>
          ))}
        </Nav>

        <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3 py-3 py-lg-0">
          <Form
            onSubmit={(e) => {
              e.preventDefault() // la pagina non si ricarica
              onSearchSubmit()
            }}
          >
            <Form.Control
              type="search"
              size="sm"
              className="navbar-search"
              placeholder="Cerca e premi Invio"
              aria-label="Cerca un titolo"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </Form>

          {/* icone finte */}
          <div className="d-flex align-items-center gap-3 navbar-icons">
            <span className="small fw-semibold">KIDS</span>
            <FaBell aria-label="Notifiche" />
            <FaUser aria-label="Account" />
          </div>
        </div>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNavbar

import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { FaBell, FaUser } from 'react-icons/fa'

// page: pagina aperta dal link (null = link solo grafico)
const LINKS = [
  { label: 'Home', page: 'home' },
  { label: 'TV Shows', page: 'home' },
  { label: 'Movies', page: null },
  { label: 'Recently Added', page: null },
  { label: 'My List', page: 'mylist' },
]

// Barra in alto: riceve tutti i dati da App
const MyNavbar = ({ searchValue, onSearchChange, onSearchSubmit, activePage, onNavigate }) => (
  <Navbar expand="lg" variant="dark" className="netflix-navbar">
    <Container fluid className="page-padding">
      <Navbar.Brand
        href="/"
        className="netflix-logo"
        onClick={(e) => {
          e.preventDefault() // la pagina non si ricarica
          onNavigate('home')
        }}
      >
        NETFLIX
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="main-navbar" />

      <Navbar.Collapse id="main-navbar">
        <Nav className="me-auto">
          {LINKS.map((link) => {
            // "TV Shows" acceso in home, "My List" nella sua pagina
            const isActive =
              (activePage === 'home' && link.label === 'TV Shows') ||
              (activePage === 'mylist' && link.page === 'mylist')
            return (
              <Nav.Link
                key={link.label}
                eventKey={link.label}
                active={isActive}
                href="#"
                onClick={(e) => {
                  e.preventDefault() // la pagina non si ricarica
                  if (link.page) onNavigate(link.page)
                }}
              >
                {link.label}
              </Nav.Link>
            )
          })}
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
              placeholder="Cerca un titolo"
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

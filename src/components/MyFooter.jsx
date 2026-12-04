import { Col, Container, Row } from 'react-bootstrap'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

// link finti divisi in 4 colonne
const FOOTER_LINKS = [
  ['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
  ['Audio Description', 'Investor Relations', 'Legal Notices'],
  ['Help Center', 'Jobs', 'Cookie Preferences'],
  ['Gift Cards', 'Terms of Use', 'Corporate Information'],
]

const CURRENT_YEAR = new Date().getFullYear()

const MyFooter = () => (
  <footer className="netflix-footer page-padding">
    <Container>
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8} xl={6}>
          <div className="d-flex gap-3 mb-3 footer-social">
            <FaFacebook aria-label="Facebook" />
            <FaInstagram aria-label="Instagram" />
            <FaTwitter aria-label="Twitter" />
            <FaYoutube aria-label="YouTube" />
          </div>

          {/* 2 colonne su telefono, 4 da tablet in su */}
          <Row className="footer-links">
            {FOOTER_LINKS.map((column, i) => (
              <Col xs={6} md={3} key={i}>
                {column.map((link) => (
                  <p key={link}>{link}</p>
                ))}
              </Col>
            ))}
          </Row>

          <button type="button" className="service-code-btn mb-3">
            Service Code
          </button>
          <p className="footer-copy">© 1997-{CURRENT_YEAR} Netflix, Inc.</p>
        </Col>
      </Row>
    </Container>
  </footer>
)

export default MyFooter

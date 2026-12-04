import { Spinner } from 'react-bootstrap'

// Rotellina rossa con testo, mentre i dati arrivano
const Loader = ({ text = 'Caricamento...' }) => (
  <div className="d-flex align-items-center gap-2 py-4 text-secondary">
    <Spinner animation="border" variant="danger" size="sm" role="status" />
    <span>{text}</span>
  </div>
)

export default Loader

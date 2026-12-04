import { Alert, Button } from 'react-bootstrap'

// Messaggio di errore, con pulsante "Riprova" se serve
const ErrorAlert = ({ message, onRetry }) => (
  <Alert variant="danger" className="d-flex flex-wrap align-items-center justify-content-between gap-2">
    <span>⚠️ {message}</span>
    {onRetry && (
      <Button variant="outline-light" size="sm" onClick={onRetry}>
        Riprova
      </Button>
    )}
  </Alert>
)

export default ErrorAlert

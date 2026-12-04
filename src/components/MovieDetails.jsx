import { Component } from 'react'
import { Badge, Col, Row } from 'react-bootstrap'
import { FaStar } from 'react-icons/fa'
import { getMovieDetails } from '../services/omdb'
import Loader from './Loader'
import ErrorAlert from './ErrorAlert'
import Trailer from './Trailer'

// OMDb scrive "N/A" quando un dato manca
const has = (value) => value && value !== 'N/A'

// Una riga di informazioni, mostrata solo se il dato c'è
const InfoRow = ({ label, value }) =>
  has(value) && (
    <p className="mb-1 small">
      <span className="text-secondary">{label}:</span> {value}
    </p>
  )

// Locandina e informazioni del film scelto
class MovieDetails extends Component {
  state = {
    details: null,
    isLoading: true,
    error: null,
  }

  componentDidMount() {
    this.loadDetails()
  }

  loadDetails = async () => {
    this.setState({ isLoading: true, error: null })
    try {
      const details = await getMovieDetails(this.props.movie.imdbID)
      this.setState({ details, isLoading: false })
    } catch (error) {
      this.setState({ error: error.message, isLoading: false })
    }
  }

  render() {
    const { movie } = this.props
    const { details, isLoading, error } = this.state

    return (
      <Row className="g-3 align-items-start">
        {/* la locandina c'è già, quindi si vede subito */}
        <Col xs={6} sm={4} className="mx-auto mx-sm-0">
          {has(movie.Poster) ? (
            <img src={movie.Poster} alt={movie.Title} className="details-poster" />
          ) : (
            <div className="details-poster details-poster-empty">{movie.Title}</div>
          )}
        </Col>

        <Col xs={12} sm={8}>
          {isLoading && <Loader text="Carico le informazioni..." />}
          {!isLoading && error && <ErrorAlert message={error} onRetry={this.loadDetails} />}

          {!isLoading && !error && details && (
            <>
              {/* anno, età consigliata, durata e tipo */}
              <div className="d-flex flex-wrap gap-2 mb-2 small text-secondary">
                {[details.Year, details.Rated, details.Runtime].filter(has).map((info) => (
                  <span key={info} className="details-tag">
                    {info}
                  </span>
                ))}
                <span className="details-tag text-capitalize">{details.Type}</span>
              </div>

              {has(details.imdbRating) && (
                <p className="mb-2">
                  <FaStar className="text-warning me-1" />
                  <strong>{details.imdbRating}</strong>
                  <span className="text-secondary small"> / 10 su IMDb</span>
                </p>
              )}

              {has(details.Genre) && (
                <div className="d-flex flex-wrap gap-1 mb-2">
                  {details.Genre.split(', ').map((genre) => (
                    <Badge key={genre} bg="danger">
                      {genre}
                    </Badge>
                  ))}
                </div>
              )}

              {has(details.Plot) && <p className="mb-2">{details.Plot}</p>}

              <InfoRow label="Regia" value={details.Director} />
              <InfoRow label="Attori" value={details.Actors} />
              <InfoRow label="Premi" value={details.Awards} />

              <Trailer title={details.Title} year={details.Year} />
            </>
          )}
        </Col>
      </Row>
    )
  }
}

export default MovieDetails

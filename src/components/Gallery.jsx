import { Component } from 'react'
import { searchMovies } from '../services/omdb'
import MovieGrid from './MovieGrid'
import Loader from './Loader'
import ErrorAlert from './ErrorAlert'

// Riga di locandine: carica i film appena compare
class Gallery extends Component {
  state = {
    movies: [],
    isLoading: true,
    error: null,
  }

  // numero dell'ultima richiesta partita
  lastRequest = 0

  componentDidMount() {
    this.loadMovies()
  }

  componentDidUpdate(prevProps) {
    // nuova ricerca: ricarica i film
    if (prevProps.query !== this.props.query) this.loadMovies()
  }

  loadMovies = async () => {
    const requestId = ++this.lastRequest
    this.setState({ isLoading: true, error: null })
    try {
      const movies = await searchMovies(this.props.query, this.props.type)
      if (requestId !== this.lastRequest) return // risposta vecchia, ignorata
      this.setState({ movies, isLoading: false })
    } catch (error) {
      if (requestId !== this.lastRequest) return
      this.setState({ error: error.message, isLoading: false })
    }
  }

  render() {
    const { title, limit, onSelectMovie, favoriteIds, onToggleFavorite } = this.props
    const { movies, isLoading, error } = this.state
    const visibleMovies = limit ? movies.slice(0, limit) : movies

    return (
      <section className="gallery">
        <h2 className="gallery-title">{title}</h2>

        {isLoading && <Loader />}

        {!isLoading && error && <ErrorAlert message={error} onRetry={this.loadMovies} />}

        {!isLoading && !error && visibleMovies.length === 0 && (
          <p className="text-secondary">Nessun titolo trovato.</p>
        )}

        {!isLoading && !error && visibleMovies.length > 0 && (
          <MovieGrid
            movies={visibleMovies}
            onSelectMovie={onSelectMovie}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </section>
    )
  }
}

export default Gallery

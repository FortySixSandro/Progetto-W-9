import { Component } from 'react'
import { Col, Row } from 'react-bootstrap'
import { searchMovies } from '../services/omdb'
import MovieCard from './MovieCard'

// Riga di locandine: carica i film appena compare
class Gallery extends Component {
  state = {
    movies: [],
  }

  componentDidMount() {
    this.loadMovies()
  }

  loadMovies = async () => {
    try {
      const movies = await searchMovies(this.props.query, this.props.type)
      this.setState({ movies })
    } catch (error) {
      console.error(error)
    }
  }

  render() {
    const { title, limit } = this.props
    const { movies } = this.state
    const visibleMovies = limit ? movies.slice(0, limit) : movies

    return (
      <section className="gallery">
        <h2 className="gallery-title">{title}</h2>
        {/* 2 per riga su telefono, 4 su tablet, 6 su desktop */}
        <Row className="g-2">
          {visibleMovies.map((movie) => (
            <Col xs={6} md={3} lg={2} key={movie.imdbID}>
              <MovieCard movie={movie} />
            </Col>
          ))}
        </Row>
      </section>
    )
  }
}

export default Gallery

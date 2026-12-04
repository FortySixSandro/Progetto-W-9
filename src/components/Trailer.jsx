import { Component } from 'react'
import { Button, Ratio } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import { findTrailer } from '../services/youtube'
import Loader from './Loader'
import ErrorAlert from './ErrorAlert'

// Bottone "Guarda il trailer" e video di YouTube
class Trailer extends Component {
  state = {
    videoId: null, // codice del video trovato
    isOpen: false, // video visibile o nascosto
    isLoading: false,
    error: null,
  }

  toggleTrailer = async () => {
    // video già trovato: basta mostrarlo o nasconderlo
    if (this.state.videoId) {
      this.setState({ isOpen: !this.state.isOpen })
      return
    }

    this.setState({ isOpen: true, isLoading: true, error: null })
    try {
      const videoId = await findTrailer(this.props.title, this.props.year)
      if (!videoId) throw new Error('Nessun trailer trovato su YouTube')
      this.setState({ videoId, isLoading: false })
    } catch (error) {
      this.setState({ error: error.message, isLoading: false })
    }
  }

  render() {
    const { title } = this.props
    const { videoId, isOpen, isLoading, error } = this.state

    return (
      <div className="mt-3">
        <Button variant="danger" size="sm" onClick={this.toggleTrailer}>
          <FaPlay className="me-2" />
          {isOpen ? 'Nascondi il trailer' : 'Guarda il trailer'}
        </Button>

        {isOpen && (
          <div className="mt-3">
            {isLoading && <Loader text="Cerco il trailer..." />}
            {!isLoading && error && <ErrorAlert message={error} onRetry={this.toggleTrailer} />}
            {!isLoading && videoId && (
              // 16x9: il video mantiene la forma giusta su ogni schermo
              <Ratio aspectRatio="16x9">
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title={`Trailer di ${title}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="trailer-frame"
                />
              </Ratio>
            )}
          </div>
        )}
      </div>
    )
  }
}

export default Trailer

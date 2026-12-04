import { Component } from 'react'
import { Container } from 'react-bootstrap'
import { MOVIES_PER_GALLERY, SAGAS } from './config'
import MyNavbar from './components/MyNavbar'
import PageToolbar from './components/PageToolbar'
import Gallery from './components/Gallery'
import ReviewsModal from './components/ReviewsModal'
import MyFooter from './components/MyFooter'

// Componente principale della pagina
class App extends Component {
  state = {
    searchInput: '', // testo scritto nella barra di ricerca
    searchQuery: '', // ricerca confermata con Invio (vuota = home)
    selectedMovie: null, // film cliccato (null = finestra chiusa)
  }

  handleSearchChange = (value) => {
    // barra svuotata: tornano subito le gallerie
    if (value.trim() === '') {
      this.setState({ searchInput: value, searchQuery: '' })
    } else {
      this.setState({ searchInput: value })
    }
  }

  handleSearchSubmit = () => {
    this.setState({ searchQuery: this.state.searchInput.trim() })
  }

  // click sul logo: torna alla home
  goHome = () => {
    this.setState({ searchInput: '', searchQuery: '' })
  }

  openReviews = (movie) => this.setState({ selectedMovie: movie })
  closeReviews = () => this.setState({ selectedMovie: null })

  render() {
    const { searchInput, searchQuery, selectedMovie } = this.state

    return (
      <div className="app">
        <MyNavbar
          searchValue={searchInput}
          onSearchChange={this.handleSearchChange}
          onSearchSubmit={this.handleSearchSubmit}
          onLogoClick={this.goHome}
        />

        <main className="page-padding flex-grow-1">
          <Container fluid className="px-0">
            {searchQuery ? (
              // con una ricerca: una sola galleria con i risultati
              <Gallery
                title={`Risultati per "${searchQuery}"`}
                query={searchQuery}
                onSelectMovie={this.openReviews}
              />
            ) : (
              <>
                <PageToolbar />
                {SAGAS.map((saga) => (
                  <Gallery
                    key={saga.query}
                    title={saga.title}
                    query={saga.query}
                    type="movie"
                    limit={MOVIES_PER_GALLERY}
                    onSelectMovie={this.openReviews}
                  />
                ))}
              </>
            )}
          </Container>
        </main>

        <MyFooter />

        <ReviewsModal movie={selectedMovie} onHide={this.closeReviews} />
      </div>
    )
  }
}

export default App

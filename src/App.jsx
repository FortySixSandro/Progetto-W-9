import { Component } from 'react'
import { Container } from 'react-bootstrap'
import { MIN_SEARCH_LENGTH, MOVIES_PER_GALLERY, SAGAS, SEARCH_DELAY } from './config'
import MyNavbar from './components/MyNavbar'
import PageToolbar from './components/PageToolbar'
import Gallery from './components/Gallery'
import MyList from './components/MyList'
import ReviewsModal from './components/ReviewsModal'
import MyFooter from './components/MyFooter'

// Preferiti salvati nel browser: restano anche ricaricando la pagina
const loadFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || []
  } catch {
    return []
  }
}

// Componente principale della pagina
class App extends Component {
  state = {
    searchInput: '', // testo scritto nella barra di ricerca
    searchQuery: '', // ricerca in corso (vuota = home)
    selectedMovie: null, // film cliccato (null = finestra chiusa)
    page: 'home', // pagina mostrata: 'home' oppure 'mylist'
    favorites: loadFavorites(), // film preferiti
  }

  // timer della ricerca: parte quando si smette di scrivere
  searchTimer = null

  componentDidUpdate(prevProps, prevState) {
    // preferiti cambiati: vengono salvati nel browser
    if (prevState.favorites !== this.state.favorites) {
      localStorage.setItem('favorites', JSON.stringify(this.state.favorites))
    }
  }

  componentWillUnmount() {
    clearTimeout(this.searchTimer)
  }

  handleSearchChange = (value) => {
    this.setState({ searchInput: value })
    clearTimeout(this.searchTimer) // nuova lettera: il timer riparte

    const text = value.trim()
    if (text === '') {
      // barra svuotata: tornano subito le gallerie
      this.setState({ searchQuery: '' })
    } else if (text.length >= MIN_SEARCH_LENGTH) {
      // cerca dopo una breve pausa, non a ogni lettera
      this.searchTimer = setTimeout(() => this.setState({ searchQuery: text }), SEARCH_DELAY)
    }
  }

  // Invio: cerca subito, senza aspettare
  handleSearchSubmit = () => {
    clearTimeout(this.searchTimer)
    const text = this.state.searchInput.trim()
    if (text.length >= MIN_SEARCH_LENGTH) this.setState({ searchQuery: text })
  }

  // cambio pagina (logo e link della navbar): la ricerca si svuota
  goToPage = (page) => {
    clearTimeout(this.searchTimer)
    this.setState({ page, searchInput: '', searchQuery: '' })
  }

  // cuoricino: aggiunge il film ai preferiti, o lo toglie se c'è già
  toggleFavorite = (movie) => {
    // parte sempre dalla lista più recente
    this.setState(({ favorites }) => {
      const isFavorite = favorites.some((m) => m.imdbID === movie.imdbID)
      return {
        favorites: isFavorite ? favorites.filter((m) => m.imdbID !== movie.imdbID) : [...favorites, movie],
      }
    })
  }

  openReviews = (movie) => this.setState({ selectedMovie: movie })
  closeReviews = () => this.setState({ selectedMovie: null })

  render() {
    const { searchInput, searchQuery, selectedMovie, page, favorites } = this.state
    const favoriteIds = favorites.map((m) => m.imdbID)
    // props uguali per tutte le gallerie
    const cardProps = {
      onSelectMovie: this.openReviews,
      favoriteIds,
      onToggleFavorite: this.toggleFavorite,
    }
    // 1 o 2 lettere: OMDb non riesce ancora a cercare
    const typedLetters = searchInput.trim().length
    const tooShort = typedLetters > 0 && typedLetters < MIN_SEARCH_LENGTH

    return (
      <div className="app">
        <MyNavbar
          searchValue={searchInput}
          onSearchChange={this.handleSearchChange}
          onSearchSubmit={this.handleSearchSubmit}
          activePage={page}
          onNavigate={this.goToPage}
        />

        <main className="page-padding flex-grow-1">
          <Container fluid className="px-0">
            {tooShort ? (
              <section className="gallery">
                <h2 className="gallery-title">Risultati per "{searchInput.trim()}"</h2>
                <p className="text-secondary">
                  Continua a scrivere: servono almeno {MIN_SEARCH_LENGTH} lettere per cercare.
                </p>
              </section>
            ) : searchQuery ? (
              // con una ricerca: una sola galleria con i risultati
              <Gallery
                title={`Risultati per "${searchQuery}"`}
                // con * OMDb trova anche le parole non finite ("bat" -> Batman)
                query={`${searchQuery}*`}
                {...cardProps}
              />
            ) : page === 'mylist' ? (
              <MyList favorites={favorites} {...cardProps} />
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
                    {...cardProps}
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

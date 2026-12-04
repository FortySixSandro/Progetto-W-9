import { Component } from 'react'
import { Container } from 'react-bootstrap'
import { MOVIES_PER_GALLERY, SAGAS } from './config'
import MyNavbar from './components/MyNavbar'
import PageToolbar from './components/PageToolbar'
import Gallery from './components/Gallery'
import MyFooter from './components/MyFooter'

// Componente principale della pagina
class App extends Component {
  state = {
    searchInput: '', // testo scritto nella barra di ricerca
  }

  handleSearchChange = (value) => {
    this.setState({ searchInput: value })
  }

  handleSearchSubmit = () => {
    // la ricerca vera arriva più avanti
  }

  // click sul logo: svuota la barra di ricerca
  goHome = () => {
    this.setState({ searchInput: '' })
  }

  render() {
    const { searchInput } = this.state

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
            <PageToolbar />
            {SAGAS.map((saga) => (
              <Gallery
                key={saga.query}
                title={saga.title}
                query={saga.query}
                type="movie"
                limit={MOVIES_PER_GALLERY}
              />
            ))}
          </Container>
        </main>

        <MyFooter />
      </div>
    )
  }
}

export default App

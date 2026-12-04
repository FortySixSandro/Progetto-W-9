import { Dropdown } from 'react-bootstrap'
import { BsGridFill, BsGrid3X3GapFill } from 'react-icons/bs'

const GENRES = ['Comedy', 'Drama', 'Thriller', 'Fantasy', 'Sci-Fi', 'Documentary']

// Titolo, menu dei generi e icone: solo grafica
const PageToolbar = () => (
  <div className="d-flex align-items-center justify-content-between mb-3 mb-md-4">
    <div className="d-flex align-items-center gap-3">
      <h1 className="page-title mb-0">TV Shows</h1>
      <Dropdown>
        <Dropdown.Toggle size="sm" className="genres-toggle">
          Genres
        </Dropdown.Toggle>
        <Dropdown.Menu variant="dark">
          {GENRES.map((genre) => (
            <Dropdown.Item key={genre} as="button">
              {genre}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>

    {/* icone finte, non fanno nulla */}
    <div className="d-flex gap-3 toolbar-icons">
      <BsGridFill aria-label="Vista griglia grande" />
      <BsGrid3X3GapFill aria-label="Vista griglia piccola" />
    </div>
  </div>
)

export default PageToolbar

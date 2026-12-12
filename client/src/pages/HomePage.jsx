import { useCallback, useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import BookGrid from '../components/BookGrid'

const API_URL = import.meta.env.VITE_API_URL

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [sortBy, setSortBy] = useState('title')
  const [genres, setGenres] = useState([])
  const [genreError, setGenreError] = useState('')

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`)

        if (!response.ok) {
          throw new Error('Unable to load genres.')
        }

        const result = await response.json()
        setGenres(result)
      } catch (error) {
        setGenreError(error.message)
      }
    }

    fetchGenres()
  }, [])

  return (
    <main>
      <header className="site-header">
        <div className="header-content">
          <h1>Book Haven</h1>
          <p>Your gateway to knowledge and discovery.</p>
        </div>
      </header>

      <section className="catalog-section">
        <div className="catalog-heading">
          <div>
            <span className="eyebrow">DISCOVER YOUR NEXT READ</span>
            <h2>Explore Our Library</h2>
            <p>Find your next favourite book from our collection.</p>
          </div>
        </div>

        <div className="filter-panel">
          <SearchBar onSearch={handleSearch} />

          <select
            value={genreId}
            onChange={(event) => setGenreId(event.target.value)}
            aria-label="Filter by genre"
          >
            <option value="">All genres</option>

            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort books"
          >
            <option value="title">Sort by title</option>
            <option value="author">Sort by author</option>
          </select>
        </div>

        {genreError && (
          <p className="error-message">{genreError}</p>
        )}

        <BookGrid
          genreId={genreId}
          search={search}
          sortBy={sortBy}
        />
      </section>

      <footer className="site-footer">
        <p>Book Haven — Your library, your world.</p>
      </footer>
    </main>
  )
}

export default HomePage
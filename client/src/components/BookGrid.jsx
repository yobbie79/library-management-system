import { useEffect, useState } from 'react'
import BookCard from './BookCard'

const API_URL = import.meta.env.VITE_API_URL

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchBooks() {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams({
          page: '1',
          limit: '100',
        })

        if (genreId) params.set('genreId', genreId)
        if (search) params.set('search', search)

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to retrieve books.')
        }

        const result = await response.json()

        setBooks(result.data || [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => controller.abort()
  }, [genreId, search])

  const sortedBooks = [...books].sort((a, b) => {
    return a[sortBy].localeCompare(b[sortBy])
  })

  if (loading) {
    return (
      <div className="book-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="skeleton-card" key={index}>
            <div className="skeleton-cover" />
            <div className="skeleton-line" />
            <div className="skeleton-line short" />
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="state-message error-message">
        <h3>Unable to load books</h3>
        <p>{error}</p>
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="state-message">
        <h3>No books found</h3>
        <p>Try another search term or genre.</p>
      </div>
    )
  }

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid
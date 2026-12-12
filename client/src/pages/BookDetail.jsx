import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchBook() {
      setLoading(true)
      setError('')
      setBook(null)

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : 'Unable to load book details.',
          )
        }

        const result = await response.json()
        setBook(result)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBook()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return <p className="state-message">Loading book details...</p>
  }

  if (error) {
    return (
      <main className="detail-container">
        <p className="error-message">{error}</p>
        <Link to="/">← Back to catalog</Link>
      </main>
    )
  }

  return (
    <main className="detail-container">
      <Link to="/" className="back-link">
        ← Back to catalog
      </Link>

      <article className="detail-card">
        <div className="detail-cover">📖</div>

        <div className="detail-info">
          <span className="genre-badge">
            {book.genre?.name || 'Uncategorized'}
          </span>

          <h1>{book.title}</h1>

          <h3>By {book.author}</h3>

          <p>{book.description || 'No description available.'}</p>

          <div className="detail-facts">
            <p><strong>ISBN:</strong> {book.isbn}</p>

            <p>
              <strong>Total copies:</strong> {book.totalCopies}
            </p>

            <p>
              <strong>Genre:</strong> {book.genre?.name || 'Unknown'}
            </p>

            <p>
              <strong>Published:</strong>{' '}
              {book.publishedAt
                ? new Date(book.publishedAt).toLocaleDateString()
                : 'Not specified'}
            </p>
          </div>
        </div>
      </article>
    </main>
  )
}

export default BookDetail
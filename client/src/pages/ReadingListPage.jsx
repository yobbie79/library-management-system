import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

const API_URL = import.meta.env.VITE_API_URL

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleBorrowRequest() {
    if (readingList.length === 0) {
      setError('Your reading list is empty.')
      return
    }

    const token = localStorage.getItem('access_token')

    if (!token) {
      setError('Please log in before submitting a borrow request.')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const bookIds = readingList.map((book) => book.id)

      const response = await fetch(`${API_URL}/borrow-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookIds }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          Array.isArray(result.message)
            ? result.message.join(', ')
            : result.message || 'Unable to submit your borrow request.',
        )
      }

      clearList()

      setSuccess(
        result.message || 'Your borrow request was submitted successfully.',
      )
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="catalog-section">
      <div className="catalog-heading">
        <span className="eyebrow">YOUR BOOK COLLECTION</span>
        <h2>My Reading List</h2>
        <p>
          Review your selected books and submit a borrowing request.
        </p>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className="form-success" role="status">
          {success}
        </p>
      )}

      {readingList.length === 0 ? (
        <div className="state-message">
          <h3>Your reading list is empty.</h3>
          <p>Explore our library and add books you would like to borrow.</p>
          <Link to="/" className="details-link">
            Browse books
          </Link>
        </div>
      ) : (
        <>
          <p>
            You have selected <strong>{readingList.length}</strong>{' '}
            {readingList.length === 1 ? 'book' : 'books'}.
          </p>

          <div className="book-grid">
            {readingList.map((book) => (
              <article className="book-card" key={book.id}>
                <div className="book-cover">
                  <span>📖</span>
                </div>

                <div className="book-info">
                  <span className="genre-badge">
                    {book.genre?.name || 'Uncategorized'}
                  </span>

                  <h3>{book.title}</h3>

                  <p className="book-author">By {book.author}</p>

                  <p className="book-copies">
                    {book.totalCopies} copies
                  </p>

                  <button
                    type="button"
                    className="reading-list-button"
                    onClick={() => removeBook(book.id)}
                    disabled={loading}
                  >
                    Remove from Reading List
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div style={{ maxWidth: '400px', marginTop: '30px' }}>
            <button
              type="button"
              className="reading-list-button"
              onClick={handleBorrowRequest}
              disabled={loading || readingList.length === 0}
            >
              {loading ? 'Submitting Request...' : 'Submit Borrow Request'}
            </button>
          </div>
        </>
      )}
    </main>
  )
}

export default ReadingListPage
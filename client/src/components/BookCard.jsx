import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList()

  const isAdded = readingList.some(
    (item) => item.id === book.id,
  )

  return (
    <article className="book-card">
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

        <Link
          to={`/books/${book.id}`}
          className="details-link"
        >
          View details →
        </Link>

        <button
          type="button"
          className="reading-list-button"
          onClick={() =>
            isAdded
              ? removeBook(book.id)
              : addBook(book)
          }
        >
          {isAdded ? 'Remove from Reading List' : 'Add to Reading List'}
        </button>
      </div>
    </article>
  )
}

export default BookCard
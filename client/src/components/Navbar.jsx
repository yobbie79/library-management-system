import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function Navbar() {
  const { readingList } = useReadingList()
  const navigate = useNavigate()

  const token = localStorage.getItem('access_token')
  const user = JSON.parse(
    localStorage.getItem('user') || 'null',
  )

  function handleLogout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <nav className="main-navbar">
      <Link to="/" className="navbar-brand">
        Book Haven
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/reading-list" className="reading-count">
          Reading List ({readingList.length})
        </Link>

        {token ? (
          <>
            <Link to="/space-booking">Book a Space</Link>

            <span className="navbar-user">
              {user?.name || 'Reader'}
            </span>

            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register" className="register-link">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
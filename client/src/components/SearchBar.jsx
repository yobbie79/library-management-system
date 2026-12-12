import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(input.trim())
    }, 400)

    return () => clearTimeout(timer)
  }, [input, onSearch])

  return (
    <div className="search-wrapper">
      <input
        type="search"
        placeholder="Search books by title or author..."
        value={input}
        onChange={(event) => setInput(event.target.value)}
        aria-label="Search books by title or author"
      />
    </div>
  )
}

export default SearchBar
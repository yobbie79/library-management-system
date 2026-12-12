import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([])

  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loadingSpaces, setLoadingSpaces] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const today = new Date().toLocaleDateString('en-CA')

  useEffect(() => {
    async function loadSpaces() {
      try {
        const token = localStorage.getItem('access_token')

        if (!token) {
          throw new Error('Please log in to view available spaces.')
        }

        const response = await fetch(`${API_URL}/bookings/spaces`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(
            result.message || 'Unable to load library spaces.',
          )
        }

        setSpaces(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoadingSpaces(false)
      }
    }

    loadSpaces()
  }, [])

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })

    setMessage('')
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setMessage('')

    if (
      !form.spaceId ||
      !form.date ||
      !form.startTime ||
      !form.endTime
    ) {
      setError('Please complete all booking fields.')
      return
    }

    if (form.startTime >= form.endTime) {
      setError('End time must be later than start time.')
      return
    }

    const token = localStorage.getItem('access_token')

    if (!token) {
      setError('Please log in before submitting a booking.')
      return
    }

    setSubmitting(true)

    try {
      const startTime = new Date(
        `${form.date}T${form.startTime}:00`,
      )

      const endTime = new Date(
        `${form.date}T${form.endTime}:00`,
      )

      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          spaceId: Number(form.spaceId),
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        const errorMessage = Array.isArray(result.message)
          ? result.message.join(', ')
          : result.message

        throw new Error(
          errorMessage || 'Booking request failed.',
        )
      }

      setMessage(
        `Your booking request for ${result.space.name} has been submitted successfully.`,
      )

      setForm({
        spaceId: '',
        date: '',
        startTime: '',
        endTime: '',
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="booking-container">
      <form className="booking-card" onSubmit={handleSubmit}>
        <span className="eyebrow">STUDY COMFORTABLY</span>

        <h1>Book a Study Space</h1>

        <p>Choose a space and select your preferred time.</p>

        {error && (
          <p className="form-error">{error}</p>
        )}

        {message && (
          <p className="form-success">{message}</p>
        )}

        <label htmlFor="space">Choose a study space</label>

        <select
          id="space"
          name="spaceId"
          value={form.spaceId}
          onChange={handleChange}
          required
          disabled={loadingSpaces || spaces.length === 0}
        >
          <option value="">
            {loadingSpaces
              ? 'Loading spaces...'
              : 'Select a space'}
          </option>

          {spaces.map((space) => (
            <option key={space.id} value={space.id}>
              {space.name} (Capacity: {space.capacity})
            </option>
          ))}
        </select>

        <label htmlFor="date">Booking date</label>

        <input
          id="date"
          type="date"
          name="date"
          min={today}
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="startTime">Start time</label>

        <input
          id="startTime"
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End time</label>

        <input
          id="endTime"
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={submitting || loadingSpaces || spaces.length === 0}
        >
          {submitting ? 'Submitting...' : 'Submit Booking Request'}
        </button>

        <Link to="/" className="booking-back">
          Back to Library
        </Link>
      </form>
    </main>
  )
}

export default SpaceBookingPage
import { useState } from 'react'
import { Link } from 'react-router-dom'

function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const today = new Date().toLocaleDateString('en-CA')

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })

    setMessage('')
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.space || !form.date || !form.startTime || !form.endTime) {
      setError('Please complete all booking fields.')
      return
    }

    if (form.startTime >= form.endTime) {
      setError('End time must be later than start time.')
      return
    }

    setMessage(
      `Your ${form.space} booking request has been prepared for ${form.date}.`,
    )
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
          name="space"
          value={form.space}
          onChange={handleChange}
          required
        >
          <option value="">Select a space</option>
          <option value="Quiet Study Room">Quiet Study Room</option>
          <option value="Group Study Room">Group Study Room</option>
          <option value="Reading Hall">Reading Hall</option>
          <option value="Computer Study Area">Computer Study Area</option>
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

        <button type="submit">
          Submit Booking Request
        </button>

        <Link to="/" className="booking-back">
          Back to Library
        </Link>
      </form>
    </main>
  )
}

export default SpaceBookingPage
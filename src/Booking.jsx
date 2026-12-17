
import { useState } from 'react'
import './Booking.css'

function Booking() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [platform, setPlatform] = useState('')
  const [agree, setAgree] = useState(false)

  const [booking, setBooking] = useState(null)
  const [bookingId, setBookingId] = useState('')
  const [foundBooking, setFoundBooking] = useState(null)
  const [message, setMessage] = useState('')

  // Generate unique booking ID
  function generateBookingId() {
    return 'SL-' + Math.random().toString(36).substring(2, 8).toUpperCase()
  }

  // Handle form submission
  function handleBooking(e) {
    e.preventDefault()

    if (!name.trim()) {
      setMessage('Please enter your full name.')
      return
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setMessage('Please enter a valid email address.')
      return
    }

    if (!platform) {
      setMessage('Please select your preferred platform.')
      return
    }

    if (!agree) {
      setMessage('Please confirm the checkbox.')
      return
    }

    const newBooking = {
      id: generateBookingId(),
      name: name.trim(),
      email: email.trim(),
      platform: platform
    }

    const oldBookings = JSON.parse(
      localStorage.getItem('sproutsBookings') || '[]'
    )

    oldBookings.push(newBooking)

    localStorage.setItem(
      'sproutsBookings',
      JSON.stringify(oldBookings)
    )

    setBooking(newBooking)
    setMessage('')
    setName('')
    setEmail('')
    setPlatform('')
    setAgree(false)
  }

  // Find an existing booking
  function handleLookup(e) {
    e.preventDefault()

    const oldBookings = JSON.parse(
      localStorage.getItem('sproutsBookings') || '[]'
    )

    const result = oldBookings.find(
      (item) => item.id.toLowerCase() === bookingId.trim().toLowerCase()
    )

    setFoundBooking(result || null)

    if (!result) {
      setMessage('Booking not found. Please check your ID.')
    } else {
      setMessage('')
    }
  }

  // Return to booking form
  function handleNewBooking() {
    setBooking(null)
    setFoundBooking(null)
    setBookingId('')
    setMessage('')
  }

  return (
    <section className="booking-section">

      {!booking && !foundBooking && (
        <>
          <h2 className="booking-title">
            🌿 Pre-book your free copy 🌿
          </h2>

          <form className="booking-form" onSubmit={handleBooking}>

            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group platform-group">
              <label>Preferred platform</label>

              <label className="radio-option">
                <input
                  type="radio"
                  name="platform"
                  value="Steam"
                  checked={platform === 'Steam'}
                  onChange={(e) => setPlatform(e.target.value)}
                />
                Steam
              </label>

              <label className="radio-option">
                <input
                  type="radio"
                  name="platform"
                  value="Epic Games Store"
                  checked={platform === 'Epic Games Store'}
                  onChange={(e) => setPlatform(e.target.value)}
                />
                Epic Games Store
              </label>
            </div>

            <div className="agreement">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>
                I agree to receive game updates about Sprouts and Lands.
              </span>
            </div>

            {message && (
              <p className="booking-error">{message}</p>
            )}

            <button type="submit" className="booking-button">
              🌱 Confirm pre-booking 🌱
            </button>

          </form>
        </>
      )}

      {/* Booking confirmation */}
      {booking && (
        <div className="booking-success">
          <h2>🌱 You're on the list! 🌱</h2>

          <p>Your reference ID</p>

          <h1>{booking.id}</h1>

          <p>
            Preferred platform: {booking.platform}
          </p>

          <button onClick={handleNewBooking}>
            Done
          </button>
        </div>
      )}

      {/* Booking lookup */}
      {!booking && !foundBooking && (
        <div className="booking-lookup">
          <h2>🌿 Find your booking 🌿</h2>

          <form onSubmit={handleLookup}>
            <input
              type="text"
              placeholder="Enter Booking ID"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              required
            />

            <button type="submit">
              🔍 Look up booking
            </button>
          </form>

          {message && (
            <p className="booking-error">{message}</p>
          )}
        </div>
      )}

      {/* Retrieved booking details */}
      {foundBooking && (
        <div className="booking-details">
          <h2>🌿 Booking found! 🌿</h2>

          <p><strong>Full name:</strong> {foundBooking.name}</p>
          <p><strong>Email address:</strong> {foundBooking.email}</p>
          <p><strong>Platform:</strong> {foundBooking.platform}</p>
          <p><strong>Reference ID:</strong> {foundBooking.id}</p>

          <button onClick={handleNewBooking}>
            Done
          </button>
        </div>
      )}

    </section>
  )
}

export default Booking

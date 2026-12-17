import { useState } from 'react'
import { CalendarIcon, Leaf } from './Icons'
import './Booking.css'

const BOOKINGS_KEY = 'sprouts-and-lands.bookings.v1'
const EMPTY_FORM = { fullName: '', email: '', platform: 'Steam', confirmed: false }

function readBookings() {
  const raw = window.localStorage.getItem(BOOKINGS_KEY)
  if (!raw) return []
  const records = JSON.parse(raw)
  if (!Array.isArray(records)) throw new Error('Saved booking data could not be read.')
  return records
}

function createBookingId(records) {
  let id
  do {
    const randomBytes = new Uint8Array(5)
    window.crypto.getRandomValues(randomBytes)
    const token = Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase()
    id = `SL-${new Date().getFullYear()}-${token}`
  } while (records.some((record) => record.bookingId === id))
  return id
}

export default function Booking() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [createdBooking, setCreatedBooking] = useState(null)
  const [bookingError, setBookingError] = useState('')
  const [lookupId, setLookupId] = useState('')
  const [lookupResult, setLookupResult] = useState(null)

  const updateField = (event) => {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleBooking = (event) => {
    event.preventDefault()
    setBookingError('')
    setCreatedBooking(null)
    if (!form.fullName.trim()) {
      setBookingError('Please enter your name to continue.')
      return
    }

    try {
      const records = readBookings()
      const record = {
        bookingId: createBookingId(records),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        platform: form.platform,
        createdAt: new Date().toISOString(),
      }
      window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...records, record]))
      setCreatedBooking(record)
      setForm(EMPTY_FORM)
      setLookupId(record.bookingId)
      setLookupResult({ type: 'found', record })
    } catch {
      setBookingError('This browser could not save your booking. Check that local storage is available, then try again.')
    }
  }

  const handleLookup = (event) => {
    event.preventDefault()
    setLookupResult(null)
    try {
      const normalizedId = lookupId.trim().toUpperCase()
      const record = readBookings().find((item) => item.bookingId.toUpperCase() === normalizedId)
      setLookupResult(record ? { type: 'found', record } : { type: 'missing' })
    } catch {
      setLookupResult({ type: 'error' })
    }
  }

  return (
    <section id="booking" className="booking sl-section" aria-labelledby="booking-title">
      <div className="sl-container">
        <header className="booking__header">
          <p className="booking__eyebrow"><Leaf aria-hidden="true" /> Keep a little place for magic</p>
          <h2 id="booking-title" className="sl-heading">Pre-book your free copy</h2>
          <p>Register your interest now. Your details stay in this browser, and you can look them up later with your reference ID.</p>
        </header>

        <div className="booking__grid">
          <div className="booking__card booking__card--form sl-leaf-border">
            <span className="booking__step"><CalendarIcon aria-hidden="true" /> Free, no payment required</span>
            <h3>Save your spot</h3>
            <form className="booking__form" onSubmit={handleBooking}>
              <label>
                <span>Full name</span>
                <input autoComplete="name" name="fullName" value={form.fullName} onChange={updateField} required maxLength={100} placeholder="Your name" />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" autoComplete="email" name="email" value={form.email} onChange={updateField} required maxLength={254} placeholder="you@example.com" />
              </label>
              <label>
                <span>Preferred platform</span>
                <select name="platform" value={form.platform} onChange={updateField} required>
                  <option value="Steam">Steam</option>
                  <option value="Epic Games Store">Epic Games Store</option>
                </select>
              </label>
              <label className="booking__confirm">
                <input type="checkbox" name="confirmed" checked={form.confirmed} onChange={updateField} required />
                <span>I confirm I’m interested in receiving the free game when it releases.</span>
              </label>
              {bookingError && <p className="booking__message booking__message--error" role="alert">{bookingError}</p>}
              <button className="sl-btn sl-btn--primary booking__submit" type="submit">Create my free booking</button>
            </form>
            {createdBooking && (
              <div className="booking__success" role="status" aria-live="polite">
                <strong>Your spot is saved in this browser!</strong>
                <span>Your booking reference</span>
                <code>{createdBooking.bookingId}</code>
                <small>Keep this ID to retrieve your details on this device and browser.</small>
              </div>
            )}
          </div>

          <div className="booking__card booking__card--lookup">
            <p className="booking__lookup-label">Already registered?</p>
            <h3>Find your booking</h3>
            <p className="booking__lookup-copy">Enter the reference ID from your confirmation to view the saved details.</p>
            <form className="booking__lookup-form" onSubmit={handleLookup}>
              <label htmlFor="booking-id">Booking reference</label>
              <input id="booking-id" name="bookingId" value={lookupId} onChange={(event) => { setLookupId(event.target.value); setLookupResult(null) }} required placeholder="SL-2026-ABC12345" />
              <button className="sl-btn sl-btn--secondary" type="submit">Look up booking</button>
            </form>
            {lookupResult?.type === 'found' && (
              <div className="booking__result" role="status" aria-live="polite">
                <strong>Booking found</strong>
                <dl>
                  <div><dt>Name</dt><dd>{lookupResult.record.fullName}</dd></div>
                  <div><dt>Email</dt><dd>{lookupResult.record.email}</dd></div>
                  <div><dt>Platform</dt><dd>{lookupResult.record.platform}</dd></div>
                  <div><dt>Reference</dt><dd><code>{lookupResult.record.bookingId}</code></dd></div>
                </dl>
              </div>
            )}
            {lookupResult?.type === 'missing' && <p className="booking__message booking__message--error" role="status">We couldn’t find that ID in this browser. Check the reference and try again.</p>}
            {lookupResult?.type === 'error' && <p className="booking__message booking__message--error" role="alert">Saved booking data could not be read in this browser.</p>}
            <p className="booking__privacy">This is a frontend-only demo. No email is sent. Bookings stay in local storage on this browser and device.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

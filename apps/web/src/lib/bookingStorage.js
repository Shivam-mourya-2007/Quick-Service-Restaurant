import { INITIAL_BOOKINGS } from '@/data/demo'

const DRAFT_KEY = 'ncd:demo:booking-draft'
const CONFIRMED_KEY = 'ncd:demo:confirmed-booking'
const BOOKINGS_LIST_KEY = 'ncd:demo:bookings-list'

export function getNextFiveDays() {
  const days = []
  const now = new Date()
  for (let i = 0; i < 5; i += 1) {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    const iso = d.toISOString().slice(0, 10)
    const dayNum = String(d.getDate())
    const month = d.toLocaleDateString('en-US', { month: 'short' })
    const weekday = i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })
    days.push({
      iso,
      dayNum,
      month,
      weekday,
      shortLabel: `${dayNum} ${month}`,
      fullLabel: `${dayNum} ${month} ${d.getFullYear()}`,
    })
  }
  return days
}

export function getBookingDraft(restaurantId) {
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (restaurantId && parsed?.restaurantId !== restaurantId) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function saveBookingDraft(draft) {
  try {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  } catch {
    // Ignore storage errors
  }
}

export function getConfirmedBooking() {
  try {
    const raw = window.sessionStorage.getItem(CONFIRMED_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveConfirmedBooking(booking) {
  try {
    window.sessionStorage.setItem(CONFIRMED_KEY, JSON.stringify(booking))
    const existing = getBookingsList()
    const updated = [booking, ...existing.filter((b) => b.id !== booking.id)]
    window.sessionStorage.setItem(BOOKINGS_LIST_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage errors
  }
}

export function getBookingsList() {
  try {
    const raw = window.sessionStorage.getItem(BOOKINGS_LIST_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // Ignore storage errors
  }
  return INITIAL_BOOKINGS
}

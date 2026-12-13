import { INITIAL_BOOKINGS, TIME_SLOTS } from '@/data/demo'

const DRAFT_KEY = 'ncd:demo:booking-draft'
const CONFIRMED_KEY = 'ncd:demo:confirmed-booking'
const BOOKINGS_LIST_KEY = 'ncd:demo:bookings-list'

export function toLocalDateIso(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getNextFiveDays(now = new Date()) {
  const days = []
  for (let i = 0; i < 5; i += 1) {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    const iso = toLocalDateIso(d)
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

export function parseTimeSlotMinutes(slot) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(slot || '').trim())
  if (!match) return -1
  let hours = Number(match[1])
  const minutes = Number(match[2])
  const period = match[3].toUpperCase()
  if (period === 'PM' && hours !== 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0
  return hours * 60 + minutes
}

export function isTimeSlotPassed(dateIso, slot, now = new Date()) {
  const todayIso = toLocalDateIso(now)
  if (dateIso < todayIso) return true
  if (dateIso > todayIso) return false
  const slotMinutes = parseTimeSlotMinutes(slot)
  if (slotMinutes < 0) return true
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  return slotMinutes <= nowMinutes
}

export function getAvailableTimeSlots(dateIso, slots = TIME_SLOTS, now = new Date()) {
  return slots.filter((slot) => !isTimeSlotPassed(dateIso, slot, now))
}

export function isDateAvailable(dateIso, slots = TIME_SLOTS, now = new Date()) {
  return getAvailableTimeSlots(dateIso, slots, now).length > 0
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

export function clearBookingDraft() {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY)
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
    window.sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    // Ignore storage errors
  }
}

export function clearBookingStorage() {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY)
    window.sessionStorage.removeItem(CONFIRMED_KEY)
    window.sessionStorage.removeItem(BOOKINGS_LIST_KEY)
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

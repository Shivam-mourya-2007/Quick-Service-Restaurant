const CARDS_KEY_PREFIX = 'ncd:onboarding:cards:'
const LOCATION_KEY_PREFIX = 'ncd:onboarding:location:'
const COMPLETED_KEY_PREFIX = 'ncd:onboarding:completed:'

export function getSelectedBanks(userId) {
  if (!userId) return []
  try {
    const raw = window.localStorage.getItem(`${CARDS_KEY_PREFIX}${userId}`)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveSelectedBanks(userId, bankIds) {
  if (!userId) return
  try {
    window.localStorage.setItem(`${CARDS_KEY_PREFIX}${userId}`, JSON.stringify(bankIds))
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function hasCompletedOnboarding(userId) {
  if (!userId) return false
  try {
    return window.localStorage.getItem(`${COMPLETED_KEY_PREFIX}${userId}`) === 'true'
  } catch {
    return false
  }
}

export function setOnboardingCompleted(userId) {
  if (!userId) return
  try {
    window.localStorage.setItem(`${COMPLETED_KEY_PREFIX}${userId}`, 'true')
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function saveUserLocation(userId, { latitude, longitude }) {
  if (!userId) return
  try {
    window.localStorage.setItem(
      `${LOCATION_KEY_PREFIX}${userId}`,
      JSON.stringify({ latitude, longitude }),
    )
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

/**
 * Keeps the last known public content in the browser, so repeat visits show it at once while
 * the server wakes up. Only for content every visitor may see, never for dashboard data.
 */
const KEY_PREFIX = 'saved-content:'

/** Null when nothing is saved, or when the browser blocks storage. */
export function readSavedContent(key) {
  try {
    return JSON.parse(localStorage.getItem(KEY_PREFIX + key))
  } catch {
    return null
  }
}

export function saveContent(key, value) {
  try {
    localStorage.setItem(KEY_PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage is full or blocked. The site works without it, only slower on the next visit.
  }
}

export function forgetSavedContent(key) {
  try {
    localStorage.removeItem(KEY_PREFIX + key)
  } catch {
    // Nothing could have been saved either.
  }
}

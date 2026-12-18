import { ref } from 'vue'

/** True when the page can't be shown any more. App.vue then shows the crash screen. */
export const hasCrashed = ref(false)

const LAST_RELOAD_KEY = 'last-automatic-reload'
// A second failure this soon means that reloading doesn't help.
const RELOAD_PAUSE_MS = 60_000

// Vue's numbers for errors that leave part of the page blank: setup, render, scheduler and
// component update. In the live build Vue gives only the number, at the end of a web address.
const BLANK_PAGE_ERRORS = [
  'setup function',
  'render function',
  'scheduler flush',
  'component update',
  '#runtime-0',
  '#runtime-1',
  '#runtime-14',
  '#runtime-15',
]

function reloadOnce(address) {
  try {
    const lastReload = Number(sessionStorage.getItem(LAST_RELOAD_KEY))

    if (Date.now() - lastReload < RELOAD_PAUSE_MS) {
      return false
    }

    sessionStorage.setItem(LAST_RELOAD_KEY, String(Date.now()))
  } catch {
    // Without storage there is no way to tell a first reload from an endless loop.
    return false
  }

  window.location.assign(address)
  return true
}

export function setupFailureHandling(app, router) {
  app.config.errorHandler = (error, _component, errorInfo) => {
    console.error(error)

    // A failed click must not replace the page, or the owner could lose what they typed.
    if (BLANK_PAGE_ERRORS.some((blankPageError) => errorInfo.endsWith(blankPageError))) {
      hasCrashed.value = true
    }
  }

  // After a new deploy, an open tab asks for page files that no longer exist.
  let missingFileError = null
  window.addEventListener('vite:preloadError', (event) => {
    missingFileError = event.payload
  })

  router.onError((error, to) => {
    console.error(error)

    if (error === missingFileError && reloadOnce(to.fullPath)) {
      return
    }

    hasCrashed.value = true
  })
}

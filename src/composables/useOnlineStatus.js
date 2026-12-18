import { readonly, ref } from 'vue'

const isOnline = ref(navigator.onLine)

window.addEventListener('online', () => {
  isOnline.value = true
})
window.addEventListener('offline', () => {
  isOnline.value = false
})

/**
 * False when the device has no connection at all. True doesn't promise that the internet
 * works, so requests can still fail.
 */
export function useOnlineStatus() {
  return { isOnline: readonly(isOnline) }
}

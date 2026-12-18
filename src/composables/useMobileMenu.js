import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

// Keep in step with the breakpoint in nav-mobile.css.
const WIDE_SCREEN = '(min-width: 769px)'

/** The slide-in menu of small screens, used by the public site and the dashboard. */
export function useMobileMenu() {
  const route = useRoute()
  const menuOpen = ref(false)
  const wideScreen = window.matchMedia(WIDE_SCREEN)
  let openedFrom = null

  useBodyScrollLock(menuOpen)

  function closeMenu() {
    menuOpen.value = false
  }

  function toggleMenu() {
    openedFrom = document.activeElement
    menuOpen.value = !menuOpen.value
  }

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen.value) {
      closeMenu()
      // The menu can't hold the focus once it is closed.
      openedFrom?.focus()
    }
  }

  watch(() => route.path, closeMenu)

  onMounted(() => {
    window.addEventListener('keydown', closeOnEscape)
    // A wide screen has no menu to close, so an open one would keep the page from scrolling.
    wideScreen.addEventListener('change', closeMenu)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', closeOnEscape)
    wideScreen.removeEventListener('change', closeMenu)
  })

  return { menuOpen, toggleMenu, closeMenu }
}

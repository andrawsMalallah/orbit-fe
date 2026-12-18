import { onMounted, onUnmounted } from 'vue'

const HOVER_CLASS = 'page-scrollbar-hover'
const EDGE_WIDTH = 16

/**
 * Shows the page's scrollbar while the mouse is at the right edge. CSS alone can only
 * react to the bar itself, which is hard to find while it is invisible.
 */
export function usePageScrollbarHover() {
  const page = document.documentElement

  function updateHover(event) {
    page.classList.toggle(HOVER_CLASS, event.clientX >= page.clientWidth - EDGE_WIDTH)
  }

  function clearHover() {
    page.classList.remove(HOVER_CLASS)
  }

  onMounted(() => {
    window.addEventListener('mousemove', updateHover, { passive: true })
    page.addEventListener('mouseleave', clearHover)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', updateHover)
    page.removeEventListener('mouseleave', clearHover)
    clearHover()
  })
}

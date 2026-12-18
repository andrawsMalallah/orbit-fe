import { onUnmounted, watch } from 'vue'

const LOCK_CLASS = 'page-scroll-locked'
let lockCount = 0

function lockScroll() {
  lockCount += 1
  document.body.classList.add(LOCK_CLASS)
}

function unlockScroll() {
  lockCount -= 1

  if (lockCount === 0) {
    document.body.classList.remove(LOCK_CLASS)
  }
}

/** Keeps the page behind a menu or a pop-up from scrolling. */
export function useBodyScrollLock(isOpen) {
  watch(
    isOpen,
    (open, wasOpen) => {
      if (open) {
        lockScroll()
      } else if (wasOpen) {
        unlockScroll()
      }
    },
    { immediate: true },
  )

  onUnmounted(() => {
    if (isOpen.value) {
      unlockScroll()
    }
  })
}

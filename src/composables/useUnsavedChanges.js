import { onBeforeUnmount, onMounted, ref } from 'vue'
import { askToConfirm } from '@/composables/useConfirm'
import { useAuthStore } from '@/stores/auth'

// For every open form, a function that tells whether it has unsaved changes.
const openForms = new Set()
// The owner already said yes in our own pop-up, so the browser doesn't have to ask again.
let isLeavingConfirmed = false

function hasUnsavedForm() {
  // After the login ends there is nothing left to save to.
  return useAuthStore().isAuthenticated && [...openForms].some((isUnsaved) => isUnsaved())
}

// Browsers don't allow a pop-up of our own when the page is reloaded or closed.
window.addEventListener('beforeunload', (event) => {
  if (!isLeavingConfirmed && hasUnsavedForm()) {
    event.preventDefault()
  }
})

function askToDiscard() {
  return askToConfirm({
    title: 'Discard unsaved changes?',
    message: 'Everything you changed since the last save will be lost.',
    confirmText: 'Discard changes',
    cancelText: 'Keep editing',
    isDangerous: true,
  })
}

/** Ask this before our own code reloads the page. */
export async function confirmReload() {
  isLeavingConfirmed = !hasUnsavedForm() || (await askToDiscard())
  return isLeavingConfirmed
}

/** Notices edits to a form, so leaving or closing it can ask before throwing them away. */
export function useUnsavedChanges(readValues) {
  const savedValues = ref('')

  function markSaved() {
    savedValues.value = JSON.stringify(readValues())
  }

  function hasUnsavedChanges() {
    return JSON.stringify(readValues()) !== savedValues.value
  }

  /** Resolves to true when there is nothing to lose, or when the owner agrees to lose it. */
  async function confirmDiscard() {
    return !hasUnsavedChanges() || askToDiscard()
  }

  onMounted(() => openForms.add(hasUnsavedChanges))
  onBeforeUnmount(() => openForms.delete(hasUnsavedChanges))

  return { markSaved, hasUnsavedChanges, confirmDiscard }
}

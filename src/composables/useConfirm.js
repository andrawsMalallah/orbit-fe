import { readonly, shallowRef } from 'vue'

// The question on screen, or null. Shown by ConfirmDialog.vue, which is on the page only once.
const question = shallowRef(null)

/**
 * Asks in a pop-up and waits for the answer: true for yes, false for no, Escape or a click outside.
 *
 *   if (!(await askToConfirm({ title: 'Delete it?', confirmText: 'Delete' }))) return
 *
 * Set "isDangerous" when something is lost for good.
 */
export function askToConfirm({
  title,
  message = '',
  confirmText,
  cancelText = 'Cancel',
  isDangerous = false,
}) {
  // Only one question fits on the screen, so an older one counts as "no".
  answerQuestion(false)

  return new Promise((resolve) => {
    question.value = { title, message, confirmText, cancelText, isDangerous, resolve }
  })
}

export function answerQuestion(answer) {
  question.value?.resolve(answer)
  question.value = null
}

export function useConfirmQuestion() {
  return { question: readonly(question) }
}

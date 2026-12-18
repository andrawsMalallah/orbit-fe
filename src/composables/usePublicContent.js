import { onMounted, reactive, ref } from 'vue'
import { useLoader } from '@/composables/useLoader'
import { forgetSavedContent, readSavedContent, saveContent } from '@/utils/savedContent'

/**
 * Loads content for a public page. What the browser saved on an earlier visit shows at once
 * and is then updated quietly. Show it with ContentState.vue.
 *
 * "findSaved" can look for the content somewhere else when nothing is saved under the key.
 */
export function usePublicContent({ key, request, findSaved = () => null, fallbackMessage }) {
  const content = ref(readSavedContent(key) ?? findSaved() ?? null)
  const isNotFound = ref(false)

  const loader = useLoader(async () => {
    try {
      content.value = await request()
      isNotFound.value = false
      saveContent(key, content.value)
    } catch (error) {
      if (error.response?.status !== 404) {
        throw error
      }

      content.value = null
      isNotFound.value = true
      forgetSavedContent(key)
    }
  }, fallbackMessage)

  onMounted(loader.load)

  return reactive({ ...loader, content, isNotFound })
}

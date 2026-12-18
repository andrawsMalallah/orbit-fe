import { onBeforeUnmount, ref, watch } from 'vue'
import { useOnlineStatus } from '@/composables/useOnlineStatus'
import { describeRequestError, isConnectionProblem } from '@/utils/requestErrors'
import { MAX_AUTOMATIC_RETRIES, RETRY_DELAY_MS } from '@/utils/retryWhileWaking'

// A server that is awake answers well before this.
const SLOW_ANSWER_MS = 3000

/**
 * Loads data and keeps track of it. When the server can't be reached it tries again by itself.
 * Only for loading: repeating a save could store the same thing twice.
 * Show it with LoadState.vue.
 */
export function useLoader(request, fallbackMessage) {
  const loading = ref(true)
  const hasLoaded = ref(false)
  const loadError = ref('')
  // True while the answer is slow or the server can't be reached yet.
  const isWakingUp = ref(false)
  let isRetrying = false
  let retryTimer = null
  let slowAnswerTimer = null
  let retriesLeft = MAX_AUTOMATIC_RETRIES
  let latestAttempt = 0

  async function attempt() {
    clearTimeout(retryTimer)
    latestAttempt += 1
    const thisAttempt = latestAttempt

    try {
      await request()

      if (thisAttempt === latestAttempt) {
        hasLoaded.value = true
        loadError.value = ''
        isRetrying = false
      }
    } catch (error) {
      if (thisAttempt !== latestAttempt) {
        return
      }

      isRetrying = isConnectionProblem(error) && retriesLeft > 0
      loadError.value = isRetrying ? '' : describeRequestError(error, fallbackMessage)

      if (isRetrying) {
        retriesLeft -= 1
        retryTimer = setTimeout(attempt, RETRY_DELAY_MS)
      }
    } finally {
      if (thisAttempt === latestAttempt) {
        clearTimeout(slowAnswerTimer)
        loading.value = false
        isWakingUp.value = isRetrying
      }
    }
  }

  function load() {
    clearTimeout(slowAnswerTimer)
    slowAnswerTimer = setTimeout(() => {
      isWakingUp.value = true
    }, SLOW_ANSWER_MS)

    loading.value = true
    loadError.value = ''
    retriesLeft = MAX_AUTOMATIC_RETRIES
    return attempt()
  }

  // No need to wait for the next try once the connection is back.
  const { isOnline } = useOnlineStatus()
  watch(isOnline, (online) => {
    if (online && (isWakingUp.value || loadError.value)) {
      load()
    }
  })

  onBeforeUnmount(() => {
    clearTimeout(retryTimer)
    clearTimeout(slowAnswerTimer)
    // Makes an unfinished attempt count as old, so it can't start another retry.
    latestAttempt += 1
  })

  return { loading, hasLoaded, loadError, isWakingUp, load }
}

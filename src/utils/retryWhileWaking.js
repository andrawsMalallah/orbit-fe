import { isConnectionProblem } from '@/utils/requestErrors'

export const RETRY_DELAY_MS = 5000
// Free hosting can take about a minute to wake up.
export const MAX_AUTOMATIC_RETRIES = 12

/** Repeats a request until the server answers. Only for loading, never for saving. */
export async function retryWhileWaking(request) {
  for (let retriesLeft = MAX_AUTOMATIC_RETRIES; ; retriesLeft -= 1) {
    try {
      return await request()
    } catch (error) {
      if (!isConnectionProblem(error) || retriesLeft === 0) {
        throw error
      }

      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
    }
  }
}

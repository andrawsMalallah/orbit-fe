// The addresses in front of the server answer with these while it starts or restarts.
const SERVER_WAKING_STATUSES = [502, 503, 504]

/** True when the request may work in a moment: no internet, a timeout, or a server that is still waking up. */
export function isConnectionProblem(error) {
  return !error.response || SERVER_WAKING_STATUSES.includes(error.response.status)
}

/** The one place that turns a failed request into a message for people. */
export function describeRequestError(error, fallbackMessage) {
  const { status, data } = error.response ?? {}

  if (!status) return 'Could not reach the server. Check your connection and try again.'
  // Laravel's own word for a login that is no longer valid.
  if (data?.message === 'Unauthenticated.') return 'Your login has expired. Please log in again.'
  if (status === 413) return 'The file is too large.'

  const firstFieldMessage = Object.values(data?.errors ?? {})[0]?.[0]
  return firstFieldMessage || data?.message || fallbackMessage
}

import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')

  if (token && config.url?.includes('/admin/')) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// The server always answers with JSON. Anything else (usually the site's own page, when
// VITE_API_URL points to the wrong address) counts as a failed request, so pages show their
// error message instead of trying to read a web page as content.
api.interceptors.response.use((response) => {
  const contentType = String(response.headers['content-type'] ?? '')
  const hasBody = response.status !== 204 && response.data !== ''

  if (hasBody && !contentType.includes('application/json')) {
    const notJsonError = new Error('The server address answered with something that is not JSON.')
    notJsonError.response = { status: response.status, data: null }
    notJsonError.config = response.config
    return Promise.reject(notJsonError)
  }

  return response
})

export function setupApiInterceptors(router, getAuthStore) {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error.response?.status
      const requestUrl = error.config?.url ?? ''

      if (
        status === 401
        && requestUrl.includes('/admin/')
        && !requestUrl.includes('/admin/login')
      ) {
        const authStore = getAuthStore()

        if (authStore.isAuthenticated) {
          authStore.endExpiredLogin()

          if (router.currentRoute.value.meta.requiresAuth) {
            router.push({
              name: 'dashboard-login',
              query: { redirect: router.currentRoute.value.fullPath },
            })
          }
        }
      }

      return Promise.reject(error)
    },
  )
}

export default api

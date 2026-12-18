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

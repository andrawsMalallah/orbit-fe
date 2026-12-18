import { defineStore } from 'pinia'
import { authService } from '@/services/auth.service'

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || null,
    user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
    loading: false,
    notice: '',
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },

  actions: {
    async login(email, password) {
      this.loading = true
      this.notice = ''

      try {
        const response = await authService.login(email, password)
        this.token = response.token
        this.user = response.user
        localStorage.setItem(TOKEN_KEY, response.token)
        localStorage.setItem(USER_KEY, JSON.stringify(response.user))
        return response
      } finally {
        this.loading = false
      }
    },

    async logout() {
      try {
        if (this.token) {
          await authService.logout()
        }
      } catch {
        // Ignore logout API errors — clear client state anyway
      } finally {
        this.clearAuth()
      }
    },

    async updateProfile(payload) {
      this.loading = true

      try {
        const user = await authService.updateProfile(payload)
        this.user = user
        localStorage.setItem(USER_KEY, JSON.stringify(user))
        return user
      } finally {
        this.loading = false
      }
    },

    // The server ends every login after a password change, so this one is over too.
    endLoginAfterPasswordChange() {
      this.clearAuth()
      this.notice = 'Password changed. Please log in with your new password.'
    },

    endExpiredLogin() {
      this.clearAuth()
      this.notice = 'Your login has expired. Please log in again.'
    },

    clearAuth() {
      this.token = null
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  },
})

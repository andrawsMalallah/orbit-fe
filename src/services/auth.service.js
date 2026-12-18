import api from './api'

export const authService = {
  async login(email, password) {
    const { data } = await api.post('/admin/login', { email, password })
    return data
  },

  // The server gives the same answer whether or not the email is the admin's.
  async sendResetLink(email) {
    const { data } = await api.post('/admin/forgot-password', { email })
    return data
  },

  async resetPassword(payload) {
    const { data } = await api.post('/admin/reset-password', payload)
    return data
  },

  async logout() {
    const { data } = await api.post('/admin/logout')
    return data
  },

  async updateProfile(payload) {
    const { data } = await api.put('/admin/profile', payload)
    return data.data ?? data
  },
}

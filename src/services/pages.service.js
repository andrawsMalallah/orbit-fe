import api from './api'

export const pagesService = {
  async getPublicList() {
    const { data } = await api.get('/pages')
    return data.data ?? data
  },

  async getPublicBySlug(slug) {
    const { data } = await api.get(`/pages/${slug}`)
    return data.data ?? data
  },

  async getAdminList() {
    const { data } = await api.get('/admin/pages')
    return data.data ?? data
  },

  async update(id, payload) {
    const { data } = await api.put(`/admin/pages/${id}`, payload)
    return data.data ?? data
  },
}

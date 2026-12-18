import api from './api'
import { FORM_DATA_REQUEST, toFormData } from '@/utils/toFormData'

function parsePaginatedResponse(data) {
  return {
    items: data.data ?? [],
    meta: data.meta ?? null,
  }
}

export const projectsService = {
  async getPublicList(params = {}) {
    const { data } = await api.get('/projects', { params })
    return data.data ?? data
  },

  async getPublicBySlug(slug) {
    const { data } = await api.get(`/projects/${slug}`)
    return data.data ?? data
  },

  async getAdminList(page = 1) {
    const { data } = await api.get('/admin/projects', { params: { page } })
    return parsePaginatedResponse(data)
  },

  async create(payload) {
    const { data } = await api.post('/admin/projects', toFormData(payload), FORM_DATA_REQUEST)
    return data.data ?? data
  },

  async update(id, payload) {
    // PHP can't read files from a PUT request, so it is sent as POST and Laravel treats it as PUT.
    const formData = toFormData({ ...payload, _method: 'PUT' })
    const { data } = await api.post(`/admin/projects/${id}`, formData, FORM_DATA_REQUEST)
    return data.data ?? data
  },

  async remove(id) {
    const { data } = await api.delete(`/admin/projects/${id}`)
    return data
  },
}

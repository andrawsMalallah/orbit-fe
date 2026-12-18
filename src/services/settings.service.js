import api from './api'
import { FORM_DATA_REQUEST, toFormData } from '@/utils/toFormData'

export const settingsService = {
  async getPublic() {
    const { data } = await api.get('/site-settings')
    return data.data ?? data
  },

  async getAdmin() {
    const { data } = await api.get('/admin/site-settings')
    return data.data ?? data
  },

  // Settings that aren't in the values stay as they are.
  async update(values) {
    const { data } = await api.put('/admin/site-settings', values)
    return data.data ?? data
  },

  async uploadCv(file) {
    const { data } = await api.post('/admin/cv', toFormData({ cv: file }), FORM_DATA_REQUEST)
    return data.url
  },

  async removeCv() {
    await api.delete('/admin/cv')
  },
}

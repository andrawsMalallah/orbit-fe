import api from './api'

export const messagesService = {
  async submitContact(payload) {
    const { data } = await api.post('/contact', payload)
    return data.data ?? data
  },

  async getAdminList(page = 1) {
    const { data } = await api.get('/admin/messages', { params: { page } })

    return {
      items: data.data ?? [],
      meta: data.meta ?? null,
      unreadCount: data.unread_count ?? 0,
    }
  },

  async getUnreadCount() {
    const { data } = await api.get('/admin/messages/unread-count')
    return data.unread_count
  },

  async setRead(id, isRead) {
    const { data } = await api.patch(`/admin/messages/${id}`, { is_read: isRead })
    return data.data ?? data
  },

  async remove(id) {
    const { data } = await api.delete(`/admin/messages/${id}`)
    return data
  },
}

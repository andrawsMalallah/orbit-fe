import { defineStore } from 'pinia'
import { messagesService } from '@/services/messages.service'

export const useMessagesStore = defineStore('messages', {
  state: () => ({
    unreadCount: 0,
  }),

  actions: {
    async refreshUnreadCount() {
      try {
        this.unreadCount = await messagesService.getUnreadCount()
      } catch {
        // The badge is only a hint, so it keeps its last number when this fails.
      }
    },
  },
})

import { defineStore } from 'pinia'

const SUCCESS_DURATION_MS = 6000

let nextId = 1

/** Pop-up messages in the dashboard. Success messages close by themselves, errors stay until dismissed. */
export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    notifications: [],
  }),

  getters: {
    successes: (state) => state.notifications.filter((item) => item.type === 'success'),
    errors: (state) => state.notifications.filter((item) => item.type === 'error'),
  },

  actions: {
    success(message) {
      const id = this.add('success', message)
      setTimeout(() => this.dismiss(id), SUCCESS_DURATION_MS)
    },

    error(message) {
      // Trying again after the same problem shouldn't pile up copies of one message.
      this.notifications = this.notifications.filter(
        (item) => item.type !== 'error' || item.message !== message,
      )
      this.add('error', message)
    },

    add(type, message) {
      const id = nextId
      nextId += 1
      this.notifications.push({ id, type, message })
      return id
    },

    dismiss(id) {
      this.notifications = this.notifications.filter((item) => item.id !== id)
    },

    clear() {
      this.notifications = []
    },
  },
})

<template>
  <div class="app-status">
    <!-- Always on the page, so screen readers notice when a message is added. -->
    <div role="status">
      <p v-if="!isOnline" class="app-status__message">You're offline</p>

      <div v-if="needRefresh" class="app-status__message app-status__message--update">
        <p>New version available.</p>
        <div class="app-status__actions">
          <button type="button" class="btn btn--small btn--primary" @click="showNewVersion">
            Reload
          </button>
          <button type="button" class="btn btn--small" @click="needRefresh = false">Later</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRegisterSW } from 'virtual:pwa-register/vue'
import { confirmReload } from '@/composables/useUnsavedChanges'
import { useOnlineStatus } from '@/composables/useOnlineStatus'

// An installed app can stay open for days, so it has to look for a new version by itself.
const UPDATE_CHECK_MS = 60 * 60 * 1000
const RELOAD_FALLBACK_MS = 2000

const { isOnline } = useOnlineStatus()

const { needRefresh, updateServiceWorker } = useRegisterSW({
  onRegisteredSW(_address, registration) {
    if (!registration) {
      return
    }

    setInterval(() => {
      if (isOnline.value) {
        // Fails when the connection is bad. The next check tries again.
        registration.update().catch(() => {})
      }
    }, UPDATE_CHECK_MS)
  },
})

async function showNewVersion() {
  if (!(await confirmReload())) {
    return
  }

  needRefresh.value = false
  // Switches to the new version and reloads the page.
  updateServiceWorker()
  // On the very first visit the switch happens without the reload.
  setTimeout(() => window.location.reload(), RELOAD_FALLBACK_MS)
}
</script>

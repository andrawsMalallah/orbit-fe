<template>
  <CrashScreen v-if="hasCrashed" />
  <RouterView v-else />
  <!-- Outside the pages, so a new version can also replace one that crashed. -->
  <AppStatus />
  <ConfirmDialog />
</template>

<script setup>
import { onMounted, watch, watchEffect } from 'vue'
import AppStatus from '@/components/AppStatus.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import CrashScreen from '@/components/CrashScreen.vue'
import { useSettingsStore } from '@/stores/settings'
import { pageTitle } from '@/composables/usePageTitle'
import { useOnlineStatus } from '@/composables/useOnlineStatus'
import { usePageScrollbarHover } from '@/composables/usePageScrollbarHover'
import { hasCrashed } from '@/utils/appFailure'

const settingsStore = useSettingsStore()

usePageScrollbarHover()

onMounted(() => settingsStore.refresh())

// The texts may have failed to load, or changed, while there was no connection.
const { isOnline } = useOnlineStatus()
watch(isOnline, (online) => online && settingsStore.refresh())

watchEffect(() => {
  document.title = [pageTitle.value, settingsStore.siteTitle].filter(Boolean).join(' | ')
})
</script>

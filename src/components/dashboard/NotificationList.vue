<template>
  <Teleport to="body">
    <!-- Both areas are always on the page, because screen readers only announce changes inside an existing one. -->
    <div class="notification-list">
      <div class="notification-list__group" role="alert">
        <NotificationItem
          v-for="notification in notificationsStore.errors"
          :key="notification.id"
          :notification="notification"
          @dismiss="notificationsStore.dismiss"
        />
      </div>
      <div class="notification-list__group" role="status">
        <NotificationItem
          v-for="notification in notificationsStore.successes"
          :key="notification.id"
          :notification="notification"
          @dismiss="notificationsStore.dismiss"
        />
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount } from 'vue'
import { useNotificationsStore } from '@/stores/notifications'
import NotificationItem from '@/components/dashboard/NotificationItem.vue'

const notificationsStore = useNotificationsStore()

// Old messages make no sense after leaving the dashboard and coming back.
onBeforeUnmount(() => notificationsStore.clear())
</script>

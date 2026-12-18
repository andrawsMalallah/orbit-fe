<template>
  <div :class="['notification', `notification--${notification.type}`]">
    <p class="notification__message">{{ notification.message }}</p>
    <button
      type="button"
      class="notification__close"
      aria-label="Dismiss this message"
      @click="emit('dismiss', notification.id)"
    >
      ✕
    </button>
  </div>
</template>

<script setup>
defineProps({
  notification: { type: Object, required: true },
})

const emit = defineEmits(['dismiss'])
</script>

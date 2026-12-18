<template>
  <!-- Only screen readers notice this until the server turns out to be asleep. -->
  <div :class="state.isWakingUp ? 'load-status' : 'visually-hidden'">
    <p class="load-status__text" role="status">
      {{ statusText }}
    </p>
    <button
      v-if="state.isWakingUp && !state.loading && isOnline"
      type="button"
      class="btn btn--small"
      @click="state.load"
    >
      Retry now
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useOnlineStatus } from '@/composables/useOnlineStatus'

const WAKING_TEXT =
  'The server is waking up. This can take about a minute, and the page loads by itself.'
const OFFLINE_TEXT = "This page hasn't been saved on this device yet. It loads when you're back online."

const props = defineProps({
  // What useLoader returns, inside reactive().
  state: { type: Object, required: true },
  text: { type: String, required: true },
})

const { isOnline } = useOnlineStatus()

const statusText = computed(() => {
  if (!props.state.isWakingUp) return props.text
  return isOnline.value ? WAKING_TEXT : OFFLINE_TEXT
})
</script>

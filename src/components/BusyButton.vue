<template>
  <button type="submit" :class="['btn', { 'btn--busy': busy }]" :disabled="busy || disabled">
    <span v-if="busy" class="btn__spinner" aria-hidden="true"></span>
    <template v-if="busy">{{ busyText }}</template>
    <slot v-else />
  </button>
</template>

<script setup>
// For buttons that start a save, an upload or a login. The spinner shows that it is working.
defineProps({
  busy: { type: Boolean, required: true },
  busyText: { type: String, default: 'Saving…' },
  disabled: { type: Boolean, default: false },
})
</script>

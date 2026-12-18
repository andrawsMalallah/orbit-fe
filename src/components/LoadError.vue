<template>
  <div class="load-error" role="alert">
    <p class="load-error__message">{{ message }}</p>
    <button type="button" class="btn btn--small" @click="emit('retry')">Retry</button>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, required: true },
})

const emit = defineEmits(['retry'])
</script>

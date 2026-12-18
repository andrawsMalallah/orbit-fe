<template>
  <slot v-if="state.content" />
  <NotFoundScene v-else-if="state.isNotFound" />
  <LoadState v-else :state="state" :loading-text="loadingText">
    <template #outline><slot name="outline" /></template>
  </LoadState>
</template>

<script setup>
import LoadState from '@/components/loading/LoadState.vue'
import NotFoundScene from '@/components/NotFoundScene.vue'

defineProps({
  // What usePublicContent returns. Saved content stays on screen when an update fails.
  state: { type: Object, required: true },
  loadingText: { type: String, default: 'Loading' },
})
</script>

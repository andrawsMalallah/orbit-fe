<template>
  <img v-if="src && !loadFailed" :src="src" :alt="alt" @error="loadFailed = true" />
  <!-- What to show when there is no picture or it can't be loaded. -->
  <slot v-else />
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, required: true },
})

const loadFailed = ref(false)

// A new address deserves a new try.
watch(
  () => props.src,
  () => {
    loadFailed.value = false
  },
)
</script>

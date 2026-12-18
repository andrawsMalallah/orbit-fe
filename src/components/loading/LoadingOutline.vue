<template>
  <div class="loading-outline">
    <LoadStatus v-if="state" :state="state" :text="text" />
    <!-- The shape of the page that is coming, so nothing jumps when it arrives. -->
    <div class="loading-outline__shape" aria-hidden="true">
      <slot />
    </div>
  </div>
</template>

<script setup>
import LoadStatus from '@/components/loading/LoadStatus.vue'

defineProps({
  // What useLoader returns, inside reactive(). Leave it out when another outline on the same
  // page already tells what is going on.
  state: { type: Object, default: null },
  text: { type: String, default: 'Loading' },
})
</script>

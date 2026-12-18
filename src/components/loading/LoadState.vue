<template>
  <LoadError v-if="state.loadError" :message="state.loadError" @retry="state.load" />

  <!-- Once there is content, loading it again only dims it, so the page doesn't jump. -->
  <div v-else-if="state.hasLoaded" class="load-state" :aria-busy="isBusy">
    <LoadStatus v-if="state.isWakingUp" :state="state" :text="loadingText" />
    <div :class="['load-state__content', { 'load-state__content--busy': isBusy }]">
      <slot />
    </div>
  </div>

  <LoadingOutline v-else :state="state" :text="loadingText">
    <slot name="outline"><OutlineText :lines="4" /></slot>
  </LoadingOutline>
</template>

<script setup>
import { computed } from 'vue'
import LoadError from '@/components/LoadError.vue'
import LoadingOutline from '@/components/loading/LoadingOutline.vue'
import LoadStatus from '@/components/loading/LoadStatus.vue'
import OutlineText from '@/components/loading/OutlineText.vue'

const props = defineProps({
  // What useLoader returns, inside reactive().
  state: { type: Object, required: true },
  // Read to screen readers while the outline shows.
  loadingText: { type: String, default: 'Loading' },
})

const isBusy = computed(() => props.state.loading || props.state.isWakingUp)
</script>

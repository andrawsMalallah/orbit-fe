<template>
  <!-- Uses no stores or links, because the crash screen shows it too. -->
  <div aria-hidden="true">
    <svg
      class="ambient-layer ambient-stars"
      :viewBox="`0 0 ${SKY.width} ${SKY.height}`"
      preserveAspectRatio="xMidYMid slice"
    >
      <path class="ambient-stars__far" :d="farStars" />
      <path class="ambient-stars__near" :d="nearStars" />
      <path class="ambient-stars__warm" :d="warmStars" />
    </svg>
    <div class="ambient-layer ambient-grid"></div>
    <div class="ambient-layer ambient-scanlines"></div>
    <div v-if="glow" class="ambient-layer ambient-glow"></div>
  </div>
</template>

<script setup>
import { createRandom, drawStars } from '@/utils/starMap'

defineProps({
  glow: { type: Boolean, default: false },
})

const SKY = { width: 1600, height: 1000 }

const random = createRandom('sky')
const farStars = drawStars(random, { ...SKY, count: 150 })
const nearStars = drawStars(random, { ...SKY, count: 32 })
const warmStars = drawStars(random, { ...SKY, count: 7 })
</script>

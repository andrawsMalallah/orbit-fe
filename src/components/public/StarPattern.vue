<template>
  <!-- A made-up constellation, shown where a project has no picture. -->
  <svg
    class="star-pattern"
    :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <path class="star-pattern__dust" :d="pattern.dust" />
    <path class="star-pattern__lines" :d="pattern.lines" />
    <circle
      v-for="star in pattern.stars"
      :key="star.x"
      :class="['star-pattern__star', { 'star-pattern__star--main': star.isMain }]"
      :cx="star.x"
      :cy="star.y"
      :r="star.size"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { createRandom, drawStars } from '@/utils/starMap'

const WIDTH = 320
const HEIGHT = 180
// Keeps the constellation clear of the edges, the card's number and its dark lower part.
const SIDE_SPACE = 46
const TOP_SPACE = 36
const BOTTOM_SPACE = 44

const props = defineProps({
  // The same text always draws the same pattern.
  seed: { type: String, required: true },
})

const pattern = computed(() => {
  const random = createRandom(props.seed)
  const starCount = 5 + Math.floor(random() * 3)
  const columnWidth = (WIDTH - 2 * SIDE_SPACE) / (starCount - 1)
  const openHeight = HEIGHT - TOP_SPACE - BOTTOM_SPACE
  const mainStar = Math.floor(random() * starCount)
  let isUpper = random() < 0.5

  // One star per column, mostly switching between the upper and lower half, so the line
  // always has a clear shape and never crosses itself.
  const stars = Array.from({ length: starCount }, (_, column) => {
    const half = isUpper ? 0 : openHeight / 2
    isUpper = random() < 0.75 ? !isUpper : isUpper

    return {
      x: Math.round(SIDE_SPACE + column * columnWidth + (random() - 0.5) * columnWidth * 0.6),
      y: Math.round(TOP_SPACE + half + (random() * openHeight) / 2),
      size: column === mainStar ? 4 : 2 + random(),
      isMain: column === mainStar,
    }
  })

  return {
    stars,
    lines: `M${stars.map((star) => `${star.x} ${star.y}`).join('L')}`,
    dust: drawStars(random, { count: 45, width: WIDTH, height: HEIGHT }),
  }
})
</script>

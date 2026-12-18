<template>
  <div class="not-found">
    <!-- "404" with a black hole as the zero, like the logo. Screen readers get the text below. -->
    <svg class="not-found__scene" viewBox="0 0 720 360" aria-hidden="true">
      <defs>
        <linearGradient id="not-found-disc" x1="0" x2="1">
          <stop offset="0" class="not-found__disc-edge" />
          <stop offset="0.5" class="not-found__disc-center" />
          <stop offset="1" class="not-found__disc-edge" />
        </linearGradient>
        <linearGradient id="not-found-digit-left" x1="0.35" x2="1">
          <stop offset="0" class="not-found__digit-far" />
          <stop offset="1" class="not-found__digit-near" />
        </linearGradient>
        <linearGradient id="not-found-digit-right" x1="0.65" x2="0">
          <stop offset="0" class="not-found__digit-far" />
          <stop offset="1" class="not-found__digit-near" />
        </linearGradient>
        <radialGradient id="not-found-glow">
          <stop offset="0.45" class="not-found__glow-center" />
          <stop offset="1" class="not-found__glow-edge" />
        </radialGradient>
        <path id="not-found-orbit" d="M360 46A134 134 0 1 1 359.9 46" />
      </defs>

      <circle
        v-for="star in STARS"
        :key="`${star.x}-${star.y}`"
        class="not-found__star"
        :cx="star.x"
        :cy="star.y"
        :r="star.size"
      />

      <!-- Both numbers fade on the side of the hole, as if their light were being pulled in. -->
      <text class="not-found__digit" fill="url(#not-found-digit-left)" x="128" y="270">4</text>
      <text class="not-found__digit" fill="url(#not-found-digit-right)" x="592" y="270">4</text>

      <circle class="not-found__glow" fill="url(#not-found-glow)" cx="360" cy="180" r="170" />

      <g transform="rotate(-14 360 180)">
        <path
          v-for="ring in DISC_RINGS"
          :key="`back-${ring.width}`"
          class="not-found__disc"
          stroke="url(#not-found-disc)"
          :d="ringHalf(ring, 1)"
          :stroke-width="ring.thickness"
        />
        <circle class="not-found__hole" cx="360" cy="180" r="84" />
        <path
          v-for="ring in DISC_RINGS"
          :key="`front-${ring.width}`"
          class="not-found__disc"
          stroke="url(#not-found-disc)"
          :d="ringHalf(ring, 0)"
          :stroke-width="ring.thickness"
        />
        <path
          v-for="ring in DISC_RINGS"
          :key="`streak-${ring.width}`"
          class="not-found__streak"
          :d="ringHalf(ring, 0)"
        />
      </g>

      <g class="not-found__orbit">
        <text class="not-found__orbit-text">
          <textPath href="#not-found-orbit">{{ missingAddress }}</textPath>
        </text>
      </g>
    </svg>

    <h1 class="not-found__title">Page not found</h1>
    <p class="not-found__text">
      No signal came back from <code class="not-found__address">{{ missingAddress }}</code>.
      The address may have a typing mistake, or the page is no longer here.
    </p>

    <div class="not-found__actions">
      <slot />
      <RouterLink to="/" class="btn" :class="{ 'btn--primary': !$slots.default }">
        {{ settingsStore.projectsButtonText }}
      </RouterLink>
      <RouterLink v-if="!pagesStore.isHidden('contact')" to="/contact" class="btn">
        {{ settingsStore.contactButtonText }}
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { usePageTitle } from '@/composables/usePageTitle'
import { usePagesStore } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'

const MAX_ADDRESS_LENGTH = 40

// Half the width and half the height of each ring of hot gas around the hole.
const DISC_RINGS = [
  { width: 178, height: 34, thickness: 2 },
  { width: 160, height: 29, thickness: 7 },
  { width: 138, height: 23, thickness: 12 },
  { width: 114, height: 17, thickness: 5 },
]
const STARS = [
  { x: 34, y: 52, size: 1.2 },
  { x: 92, y: 322, size: 1.6 },
  { x: 216, y: 30, size: 1 },
  { x: 250, y: 334, size: 1.2 },
  { x: 470, y: 22, size: 1.6 },
  { x: 508, y: 330, size: 1 },
  { x: 650, y: 40, size: 1.2 },
  { x: 694, y: 296, size: 1.6 },
]

const route = useRoute()
const pagesStore = usePagesStore()
const settingsStore = useSettingsStore()

usePageTitle('Page not found')

// Kept as it was when the page opened, so it doesn't change while leaving.
const missingAddress = shortenAddress(readableAddress(route.path))

function readableAddress(path) {
  try {
    return decodeURI(path)
  } catch {
    return path
  }
}

function shortenAddress(address) {
  return address.length > MAX_ADDRESS_LENGTH
    ? `${address.slice(0, MAX_ADDRESS_LENGTH)}…`
    : address
}

/** The far half of a ring goes behind the hole (sweep 1), the near half in front of it (sweep 0). */
function ringHalf({ width, height }, sweep) {
  return `M${360 - width} 180A${width} ${height} 0 0 ${sweep} ${360 + width} 180`
}
</script>

<template>
  <section class="hero" ref="heroRef">
    <PlanetHorizon />
    <div class="hero__inner">
      <div class="hero__content">
        <p v-if="settingsStore.heroLabel" class="hero__eyebrow" data-animate>
          {{ settingsStore.heroLabel }}
        </p>
        <h1 class="hero__headline" data-animate>{{ settingsStore.heroHeadline }}</h1>
        <p v-if="settingsStore.heroRole" class="hero__role" data-animate>{{ settingsStore.heroRole }}</p>
        <p v-if="settingsStore.bioText" class="hero__subtext" data-animate>{{ settingsStore.bioText }}</p>
        <p v-if="settingsStore.availability" class="hero__availability" data-animate>
          {{ settingsStore.availability }}
        </p>
        <div v-if="settingsStore.showHeroButtons" class="hero__actions" data-animate>
          <RouterLink :to="{ path: '/', hash: '#projects' }" class="btn btn--primary">
            {{ settingsStore.projectsButtonText }}
          </RouterLink>
          <RouterLink v-if="!pagesStore.isHidden('contact')" to="/contact" class="btn">
            {{ settingsStore.contactButtonText }}
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { animateHero } from '@/composables/useAnimations'
import PlanetHorizon from '@/components/public/PlanetHorizon.vue'
import { usePagesStore } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'

const pagesStore = usePagesStore()
const settingsStore = useSettingsStore()
const heroRef = ref(null)

onMounted(() => animateHero(heroRef.value.querySelectorAll('[data-animate]')))
</script>

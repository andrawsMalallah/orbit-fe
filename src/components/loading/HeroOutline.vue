<template>
  <section class="hero">
    <PlanetHorizon />
    <div class="hero__inner">
      <div class="hero__content">
        <LoadingOutline :state="state" text="Loading">
          <p class="hero__role"><span class="outline-bar outline-bar--label"></span></p>
          <p class="hero__headline">
            <span v-for="line in 3" :key="line" class="outline-bar outline-bar--heading"></span>
          </p>
          <OutlineText :lines="3" />
          <div class="hero__actions">
            <span class="outline-button"></span>
            <span class="outline-button"></span>
          </div>
        </LoadingOutline>
      </div>
    </div>
  </section>
</template>

<script setup>
import LoadingOutline from '@/components/loading/LoadingOutline.vue'
import OutlineText from '@/components/loading/OutlineText.vue'
import PlanetHorizon from '@/components/public/PlanetHorizon.vue'

defineProps({
  // Tells whether the server is asleep.
  state: { type: Object, required: true },
})
</script>

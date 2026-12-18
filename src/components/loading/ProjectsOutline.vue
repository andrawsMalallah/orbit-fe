<template>
  <div class="projects-grid">
    <div v-for="card in 3" :key="card" class="hud-frame hud-frame--static hud-frame--picture">
      <div>
        <div class="outline-picture"></div>
        <div class="project-card__body"><OutlineText title :lines="3" /></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import OutlineText from '@/components/loading/OutlineText.vue'
</script>

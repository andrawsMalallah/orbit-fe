<template>
  <!-- Uses no stores or links, because any of those may be what broke. -->
  <main class="crash-screen">
    <SpaceBackground />

    <div class="crash-screen__panel hud-frame hud-frame--static" role="alert">
      <h1 class="crash-screen__title">Something went wrong</h1>
      <p class="crash-screen__text">
        This page stopped working. Reloading usually fixes it. If it doesn't, try again in a few minutes.
      </p>
      <button type="button" class="btn btn--primary" @click="reload">Reload page</button>
    </div>
  </main>
</template>

<script setup>
import SpaceBackground from '@/components/SpaceBackground.vue'

function reload() {
  window.location.reload()
}
</script>

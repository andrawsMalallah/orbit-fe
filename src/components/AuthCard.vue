<template>
  <div class="login-page">
    <SpaceBackground glow />

    <div class="login-card hud-frame hud-frame--static">
      <RouterLink to="/" class="login-card__logo" aria-label="Go to the main page">
        <img src="/logo.svg" alt="" width="64" height="64" />
      </RouterLink>
      <p class="page-header__eyebrow">Admin access</p>
      <h1 class="login-card__title">{{ title }}</h1>
      <p class="login-card__subtitle">{{ subtitle }}</p>

      <slot />
    </div>
  </div>
</template>

<script setup>
import SpaceBackground from '@/components/SpaceBackground.vue'

// The frame shared by the pages you see before logging in: log in, forgot and reset password.
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
})
</script>

<template>
  <nav class="social-links" aria-label="CV and social links">
    <a
      v-if="cvUrl"
      :href="cvUrl"
      class="social-links__link social-links__link--cv"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg class="social-links__icon" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.5 1.5h6l3 3v10h-9zM9.5 1.5v3h3M5.5 8h5M5.5 11h5" />
      </svg>
      {{ cvText }}
    </a>
    <a
      v-for="(link, index) in links"
      :key="index"
      :href="link.url"
      class="social-links__link"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ link.label }}
    </a>
  </nav>
</template>

<script setup>
defineProps({
  links: { type: Array, required: true },
  // Leave it empty to show no CV button.
  cvUrl: { type: String, default: '' },
  cvText: { type: String, default: '' },
})
</script>

<template>
  <button
    type="button"
    class="nav-toggle"
    :class="{ 'nav-toggle--open': open }"
    :aria-expanded="open"
    aria-controls="primary-navigation"
    aria-label="Toggle navigation menu"
    @click="$emit('toggle')"
  >
    <span class="nav-toggle__box" aria-hidden="true">
      <span class="nav-toggle__bar"></span>
      <span class="nav-toggle__bar"></span>
      <span class="nav-toggle__bar"></span>
    </span>
  </button>
</template>

<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle'])
</script>

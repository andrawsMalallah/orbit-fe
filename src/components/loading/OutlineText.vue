<template>
  <div class="outline-text">
    <span v-if="title" class="outline-bar outline-bar--title"></span>
    <span v-for="line in lines" :key="line" class="outline-bar"></span>
  </div>
</template>

<script setup>
defineProps({
  title: { type: Boolean, default: false },
  lines: { type: Number, default: 0 },
})
</script>

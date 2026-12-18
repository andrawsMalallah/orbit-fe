<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Site content</h1>
      <p class="dashboard-header__subtitle">Edit what visitors see on the public site</p>
    </header>

    <nav class="content-sections" aria-label="Site content sections">
      <RouterLink
        v-for="section in SECTIONS"
        :key="section.name"
        :to="{ name: section.name }"
        class="content-sections__link"
      >
        {{ section.label }}
      </RouterLink>
    </nav>

    <RouterView />
  </div>
</template>

<script setup>
const SECTIONS = [
  { name: 'content-brand', label: 'Brand' },
  { name: 'content-menu', label: 'Menu' },
  { name: 'content-top', label: 'Top section' },
  { name: 'content-projects', label: 'Projects' },
  { name: 'content-about', label: 'About' },
  { name: 'content-contact', label: 'Contact' },
]
</script>

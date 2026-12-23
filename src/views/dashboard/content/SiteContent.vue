<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Site content</h1>
      <p class="dashboard-header__subtitle">Edit what visitors see on the public site</p>
    </header>

    <nav ref="sectionsNav" class="content-sections" aria-label="Site content sections">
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
import { useTemplateRef, watchPostEffect } from 'vue'
import { useRoute } from 'vue-router'

const SECTIONS = [
  { name: 'content-brand', label: 'Brand' },
  { name: 'content-menu', label: 'Menu' },
  { name: 'content-top', label: 'Top section' },
  { name: 'content-projects', label: 'Projects' },
  { name: 'content-about', label: 'About' },
  { name: 'content-contact', label: 'Contact' },
]

const route = useRoute()
const sectionsNav = useTemplateRef('sectionsNav')

function showSelectedTab() {
  sectionsNav.value
    ?.querySelector('.router-link-active')
    ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

// On a narrow screen the selected tab can be scrolled out of sight, such as after
// reloading the page on the last section, so bring it into view.
watchPostEffect(() => {
  if (!route.name) return
  showSelectedTab()
  // The web font makes the tabs wider when it arrives, so line up again after it.
  document.fonts.ready.then(showSelectedTab)
})
</script>

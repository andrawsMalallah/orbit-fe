<template>
  <div class="public-layout">
    <SpaceBackground glow />

    <div class="public-layout__content">
      <header class="public-nav" :class="{ 'public-nav--open': menuOpen }">
        <div class="public-nav__inner">
          <RouterLink to="/" class="public-nav__brand" @click="closeMenu">
            <!-- Decorative: the site name beside it is the link's text. -->
            <img src="/logo.svg" alt="" class="public-nav__logo" width="44" height="44" />
            <span class="public-nav__title public-nav__title--full">{{ siteTitle }}</span>
            <span class="public-nav__title public-nav__title--short">{{ siteFirstName }}</span>
          </RouterLink>

          <NavToggle :open="menuOpen" @toggle="toggleMenu" />

          <PublicNavLinks
            nav-id="primary-navigation"
            class="public-nav__links public-nav__links--desktop"
          />
        </div>
      </header>

      <main class="public-main">
        <!-- The key makes going from one project straight to another load the new one. -->
        <RouterView v-slot="{ Component }">
          <component :is="Component" :key="route.path" />
        </RouterView>
      </main>
      <footer class="public-footer">
        <p>{{ footerText }}</p>
      </footer>
    </div>

    <Teleport to="body">
      <div
        class="public-nav-mobile"
        :class="{ 'public-nav-mobile--open': menuOpen }"
        :inert="!menuOpen"
      >
        <button
          type="button"
          class="public-nav-mobile__overlay"
          aria-label="Close navigation menu"
          tabindex="-1"
          @click="closeMenu"
        ></button>
        <aside class="public-nav-mobile__drawer" aria-label="Mobile navigation">
          <PublicNavLinks
            nav-id="primary-navigation"
            variant="drawer"
            class="dashboard-nav public-nav-mobile__links"
            @navigate="closeMenu"
          />
        </aside>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePagesStore } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'
import { firstNameFromTitle } from '@/utils/branding'
import NavToggle from '@/components/NavToggle.vue'
import PublicNavLinks from '@/components/PublicNavLinks.vue'
import SpaceBackground from '@/components/SpaceBackground.vue'
import { useMobileMenu } from '@/composables/useMobileMenu'

const route = useRoute()
const currentYear = new Date().getFullYear()
const { menuOpen, toggleMenu, closeMenu } = useMobileMenu()
const pagesStore = usePagesStore()
const settingsStore = useSettingsStore()

const siteTitle = computed(() => settingsStore.siteTitle)
const siteFirstName = computed(() => firstNameFromTitle(siteTitle.value))

const footerText = computed(() => {
  return settingsStore.footerCopyright || `© ${currentYear} ${siteTitle.value}`
})

onMounted(() => pagesStore.refreshPublishedPages())
</script>

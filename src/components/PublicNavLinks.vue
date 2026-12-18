<template>
  <nav :id="navId" :class="navClass" aria-label="Main navigation">
    <RouterLink
      v-for="item in visibleLinks"
      :key="item.path"
      :to="item.path"
      :class="[linkClass, { [`${linkClass}--active`]: item.page === 'projects' && isOnProject }]"
      @click="emit('navigate')"
    >
      {{ item.label }}
    </RouterLink>
    <!-- The owner's way back. Visitors never see it. -->
    <RouterLink
      v-if="authStore.isAuthenticated"
      to="/dashboard"
      :class="[linkClass, 'public-nav__dashboard-link']"
      @click="emit('navigate')"
    >
      Dashboard
    </RouterLink>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { usePagesStore } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'

const props = defineProps({
  navClass: {
    type: [String, Array, Object],
    default: 'public-nav__links',
  },
  navId: {
    type: String,
    default: undefined,
  },
  variant: {
    type: String,
    default: 'inline',
    validator: (value) => ['inline', 'drawer'].includes(value),
  },
})

const emit = defineEmits(['navigate'])

const route = useRoute()
const authStore = useAuthStore()
const pagesStore = usePagesStore()
const settingsStore = useSettingsStore()

const linkClass = computed(() => {
  return props.variant === 'drawer' ? 'dashboard-nav__link' : 'public-nav__link'
})

// A project's page has its own address, so the router wouldn't mark the Projects link there.
const isOnProject = computed(() => route.name === 'project-detail')

const visibleLinks = computed(() =>
  settingsStore.menu.filter(({ page }) => page === 'projects' || !pagesStore.isHidden(page)),
)
</script>

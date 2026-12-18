<template>
  <nav
    :id="navId"
    class="dashboard-nav"
    :class="navClass"
    aria-label="Dashboard navigation"
  >
    <RouterLink to="/dashboard" class="dashboard-nav__link" @click="onNavigate">Overview</RouterLink>
    <RouterLink to="/dashboard/projects" class="dashboard-nav__link" @click="onNavigate">Projects</RouterLink>
    <RouterLink
      to="/dashboard/content"
      class="dashboard-nav__link"
      :class="{ 'dashboard-nav__link--active': isEditingContent }"
      @click="onNavigate"
    >
      Site content
    </RouterLink>
    <RouterLink to="/dashboard/messages" class="dashboard-nav__link" @click="onNavigate">
      Messages
      <span v-if="messagesStore.unreadCount" class="nav-badge">
        {{ unreadLabel }}<span class="visually-hidden"> unread</span>
      </span>
    </RouterLink>
    <RouterLink to="/dashboard/profile" class="dashboard-nav__link" @click="onNavigate">Profile</RouterLink>

    <p :id="viewSiteTitleId" class="dashboard-nav__group-title">View site</p>
    <ul :aria-labelledby="viewSiteTitleId">
      <li v-for="item in settingsStore.menu" :key="item.page">
        <span
          v-if="item.page !== 'projects' && pagesStore.isHidden(item.page)"
          class="dashboard-nav__link dashboard-nav__link--hidden-page"
        >
          {{ item.label }} <span class="dashboard-nav__hidden-mark">Hidden</span>
        </span>
        <RouterLink v-else :to="item.path" class="dashboard-nav__link" @click="onNavigate">
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed, useId } from 'vue'
import { useRoute } from 'vue-router'
import { useMessagesStore } from '@/stores/messages'
import { usePagesStore } from '@/stores/pages'
import { useSettingsStore } from '@/stores/settings'

defineProps({
  navId: {
    type: String,
    default: undefined,
  },
  navClass: {
    type: [String, Array, Object],
    default: undefined,
  },
})

const emit = defineEmits(['navigate'])

const route = useRoute()
const messagesStore = useMessagesStore()
const pagesStore = usePagesStore()
const settingsStore = useSettingsStore()
const viewSiteTitleId = useId()

const unreadLabel = computed(() => (messagesStore.unreadCount > 99 ? '99+' : messagesStore.unreadCount))
// The link opens the first section, so the router alone wouldn't mark it on the others.
const isEditingContent = computed(() => route.path.startsWith('/dashboard/content'))

function onNavigate() {
  emit('navigate')
}
</script>

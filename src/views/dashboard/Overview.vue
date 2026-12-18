<template>
  <div>
    <header class="dashboard-header">
      <h1 class="dashboard-header__title">Overview</h1>
      <p class="dashboard-header__subtitle">Welcome back, {{ authStore.user?.name || 'Admin' }}</p>
    </header>

    <LoadState :state="loadState" loading-text="Loading the overview">
      <div class="dashboard-stats">
        <div
          v-for="(label, name) in STAT_LABELS"
          :key="name"
          class="dashboard-stat hud-frame hud-frame--static"
        >
          <div class="dashboard-stat__value">{{ stats[name] }}</div>
          <div class="dashboard-stat__label">{{ label }}</div>
        </div>
      </div>

      <template #outline>
        <div class="dashboard-stats">
          <div
            v-for="(label, name) in STAT_LABELS"
            :key="name"
            class="dashboard-stat hud-frame hud-frame--static"
          >
            <OutlineText title :lines="1" />
          </div>
        </div>
      </template>
    </LoadState>
  </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { projectsService } from '@/services/projects.service'
import { pagesService } from '@/services/pages.service'
import { messagesService } from '@/services/messages.service'
import { useLoader } from '@/composables/useLoader'
import LoadState from '@/components/loading/LoadState.vue'
import OutlineText from '@/components/loading/OutlineText.vue'

const STAT_LABELS = {
  projects: 'Projects',
  pages: 'Pages',
  messages: 'Messages',
  unread: 'Unread',
}

const authStore = useAuthStore()

const stats = reactive({
  projects: 0,
  pages: 0,
  messages: 0,
  unread: 0,
})

async function fetchStats() {
  const [projects, pages, messages] = await Promise.all([
    projectsService.getAdminList(1),
    pagesService.getAdminList(),
    messagesService.getAdminList(1),
  ])
  stats.projects = projects.meta?.total ?? projects.items.length
  stats.pages = pages.length
  stats.messages = messages.meta?.total ?? messages.items.length
  stats.unread = messages.unreadCount
}

const loadState = reactive(useLoader(fetchStats, 'The overview could not be loaded.'))

onMounted(loadState.load)
</script>

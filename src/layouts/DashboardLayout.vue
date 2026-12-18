<template>
  <div class="dashboard-layout">
    <SpaceBackground />

    <Teleport to="body">
      <div
        class="dashboard-nav-mobile"
        :class="{ 'dashboard-nav-mobile--open': menuOpen }"
        :inert="!menuOpen"
      >
        <button
          type="button"
          class="dashboard-nav-mobile__overlay"
          aria-label="Close navigation menu"
          tabindex="-1"
          @click="closeMenu"
        ></button>
        <aside class="dashboard-nav-mobile__drawer" aria-label="Dashboard navigation">
          <DashboardNavLinks
            nav-id="primary-navigation"
            class="dashboard-nav-mobile__links"
            @navigate="closeMenu"
          />
      <button
        type="button"
        class="btn btn--small btn--full dashboard-nav-mobile__logout"
        @click="handleLogout"
      >
            Log out
          </button>
        </aside>
      </div>
    </Teleport>

    <aside class="dashboard-sidebar dashboard-sidebar--desktop">
      <div class="dashboard-sidebar__brand">
        Dashboard
        <span>Control panel</span>
      </div>
      <DashboardNavLinks @navigate="closeMenu" />
      <button type="button" class="btn btn--small btn--full dashboard-sidebar__logout" @click="handleLogout">
        Log out
      </button>
    </aside>

    <div class="dashboard-shell">
      <header class="dashboard-topbar" :class="{ 'dashboard-topbar--open': menuOpen }">
        <NavToggle :open="menuOpen" @toggle="toggleMenu" />
        <span class="dashboard-topbar__title">Dashboard</span>
      </header>

      <main class="dashboard-main">
        <RouterView />
      </main>
    </div>

    <NotificationList />
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useMessagesStore } from '@/stores/messages'
import { usePagesStore } from '@/stores/pages'
import NavToggle from '@/components/NavToggle.vue'
import DashboardNavLinks from '@/components/DashboardNavLinks.vue'
import SpaceBackground from '@/components/SpaceBackground.vue'
import NotificationList from '@/components/dashboard/NotificationList.vue'
import { useMobileMenu } from '@/composables/useMobileMenu'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const messagesStore = useMessagesStore()
const pagesStore = usePagesStore()
const { menuOpen, toggleMenu, closeMenu } = useMobileMenu()

// Checked on every page change, so new messages show up without a reload.
watch(() => route.path, () => messagesStore.refreshUnreadCount(), { immediate: true })

// Tells "View site" in the menu which pages are hidden.
onMounted(() => pagesStore.refreshPublishedPages())

async function handleLogout() {
  closeMenu()
  await authStore.logout()
  router.push({ name: 'dashboard-login' })
}
</script>

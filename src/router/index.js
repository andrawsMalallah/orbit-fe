import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { pageTitle } from '@/composables/usePageTitle'

const PublicLayout = () => import('@/layouts/PublicLayout.vue')
const DashboardLayout = () => import('@/layouts/DashboardLayout.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: PublicLayout,
      children: [
        {
          path: '',
          name: 'projects',
          component: () => import('@/views/public/Projects.vue'),
        },
        {
          path: 'projects',
          redirect: { name: 'projects', hash: '#projects' },
        },
        {
          path: 'projects/:slug',
          name: 'project-detail',
          component: () => import('@/views/public/ProjectDetail.vue'),
        },
        {
          path: 'about',
          name: 'about',
          component: () => import('@/views/public/About.vue'),
        },
        {
          path: 'contact',
          name: 'contact',
          component: () => import('@/views/public/Contact.vue'),
        },
        {
          path: ':pathMatch(.*)*',
          name: 'not-found',
          component: () => import('@/views/public/NotFound.vue'),
        },
      ],
    },
    {
      path: '/dashboard/login',
      name: 'dashboard-login',
      component: () => import('@/views/dashboard/Login.vue'),
      meta: { guestOnly: true, title: 'Log in' },
    },
    {
      path: '/dashboard/forgot-password',
      name: 'dashboard-forgot-password',
      component: () => import('@/views/dashboard/ForgotPassword.vue'),
      meta: { guestOnly: true, title: 'Forgot password' },
    },
    {
      // Not guest-only: the emailed link must work even in a browser that is still logged in.
      path: '/dashboard/reset-password',
      name: 'dashboard-reset-password',
      component: () => import('@/views/dashboard/ResetPassword.vue'),
      meta: { title: 'Choose a new password' },
    },
    {
      path: '/dashboard',
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard-overview',
          component: () => import('@/views/dashboard/Overview.vue'),
          meta: { title: 'Overview' },
        },
        {
          path: 'projects',
          name: 'dashboard-projects',
          component: () => import('@/views/dashboard/ProjectsManage.vue'),
          meta: { title: 'Manage projects' },
        },
        {
          path: 'content',
          component: () => import('@/views/dashboard/content/SiteContent.vue'),
          redirect: { name: 'content-brand' },
          meta: { title: 'Site content' },
          children: [
            {
              path: 'brand',
              name: 'content-brand',
              component: () => import('@/views/dashboard/content/BrandSection.vue'),
            },
            {
              path: 'menu',
              name: 'content-menu',
              component: () => import('@/views/dashboard/content/MenuSection.vue'),
            },
            {
              path: 'top',
              name: 'content-top',
              component: () => import('@/views/dashboard/content/TopSection.vue'),
            },
            {
              path: 'projects',
              name: 'content-projects',
              component: () => import('@/views/dashboard/content/ProjectsSection.vue'),
            },
            {
              path: 'about',
              name: 'content-about',
              component: () => import('@/views/dashboard/content/AboutSection.vue'),
            },
            {
              path: 'contact',
              name: 'content-contact',
              component: () => import('@/views/dashboard/content/ContactSection.vue'),
            },
          ],
        },
        {
          path: 'messages',
          name: 'dashboard-messages',
          component: () => import('@/views/dashboard/MessagesInbox.vue'),
          meta: { title: 'Messages' },
        },
        {
          path: 'profile',
          name: 'dashboard-profile',
          component: () => import('@/views/dashboard/Profile.vue'),
          meta: { title: 'Profile' },
        },
        {
          path: ':pathMatch(.*)*',
          name: 'dashboard-not-found',
          component: () => import('@/views/dashboard/DashboardNotFound.vue'),
        },
      ],
    },
  ],
  scrollBehavior(to) {
    return to.hash ? { el: to.hash } : { top: 0 }
  },
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'dashboard-login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'dashboard-overview' }
  }

  return true
})

// Pages that load their own name replace this with usePageTitle.
router.afterEach((to, from) => {
  if (to.path !== from.path) {
    pageTitle.value = to.meta.title ?? ''
  }
})

export default router

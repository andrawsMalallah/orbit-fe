import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setupApiInterceptors } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { setupFailureHandling } from '@/utils/appFailure'

// Fonts are part of the site, not loaded from Google, so visitors' addresses aren't shared
// with it. Browsers only download the character sets a page uses.
import '@fontsource-variable/dm-sans/standard.css'
import '@fontsource-variable/dm-sans/standard-italic.css'
import '@fontsource-variable/syne'
import '@fontsource-variable/jetbrains-mono'
import '@/styles/variables.css'
import '@/styles/base.css'
import '@/styles/scrollbars.css'
import '@/styles/cut-corners.css'
import '@/styles/nav-mobile.css'
import '@/styles/effects.css'
import '@/styles/layout.css'
import '@/styles/hero.css'
import '@/styles/project-card.css'
import '@/styles/contact.css'
import '@/styles/not-found.css'
import '@/styles/forms.css'
import '@/styles/loading.css'
import '@/styles/dashboard.css'
import '@/styles/dialog.css'
import '@/styles/app-status.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
setupApiInterceptors(router, () => useAuthStore())
setupFailureHandling(app, router)

app.mount('#app')

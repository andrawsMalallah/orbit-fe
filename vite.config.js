import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath, URL } from 'node:url'
import { APP_NAME } from './src/utils/branding.js'

// The same as --color-bg in variables.css.
const BACKGROUND_COLOR = '#050709'

export default defineConfig({
  plugins: [
    vue(),
    // Makes the site installable, and keeps a copy of its files in the visitor's browser.
    // Only works in a build, not in "npm run dev".
    VitePWA({
      // Ask before switching to a new version (AppStatus.vue), so nobody loses what they typed.
      registerType: 'prompt',
      manifest: {
        name: APP_NAME,
        short_name: APP_NAME,
        description: 'Projects, skills and contact details.',
        lang: 'en',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: BACKGROUND_COLOR,
        theme_color: BACKGROUND_COLOR,
        icons: [
          { src: '/icons/app-icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/app-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          // The logo has enough space around it for phones that crop icons to a circle.
          { src: '/icons/app-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      includeManifestIcons: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg}'],
        // Also covers the very first visit, instead of starting with the second.
        clientsClaim: true,
        // Never add the API here: its answers include messages and other private data.
        // The public texts are kept by utils/savedContent.js.
        runtimeCaching: [
          {
            // Font files are kept when first used rather than all up front, because there is
            // one per character set and most visitors only need one or two. Their names
            // change with their content, so a kept copy never goes out of date.
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: {
              cacheName: 'font-files',
              expiration: { maxEntries: 30, maxAgeSeconds: 365 * 24 * 60 * 60 },
            },
          },
          {
            // Uploaded pictures, from this computer or from Neon.
            urlPattern: ({ url, request }) =>
              request.destination === 'image' && url.pathname.includes('/uploads/'),
            // Fetches a fresh copy as well, because a failed answer from another site looks the
            // same as a good one, and must not stay forever.
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'pictures',
              expiration: { maxEntries: 60, purgeOnQuotaError: true },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

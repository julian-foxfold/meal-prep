import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

export default defineConfig({
  /* served at https://julian-foxfold.github.io/meal-prep/ */
  base: '/meal-prep/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png', 'icons/*.svg'],
      manifest: {
        name: 'Low-Oxalate Meal Prep',
        short_name: 'Meal prep',
        description: 'Five low-oxalate dinners a week: what to cook, what to buy, and who gets how much.',
        id: '/meal-prep/',
        start_url: '/meal-prep/#meals',
        scope: '/meal-prep/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#fdfdfc',
        theme_color: '#fdfdfc',
        lang: 'en',
        categories: ['food', 'health', 'lifestyle'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
        shortcuts: [
          { name: 'Shopping list', url: '/meal-prep/#shop', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
          { name: 'Cook tonight', url: '/meal-prep/#day-1', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
        ],
      },
      workbox: {
        // everything the build emits is precached, the Geist font files included, so the first open is enough
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: '/meal-prep/index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
    }),
  ],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
})

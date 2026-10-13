import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@atoms': fileURLToPath(new URL('./src/components/atom', import.meta.url)),
      '@molecules': fileURLToPath(new URL('./src/components/molecule', import.meta.url)),
      '@organisms': fileURLToPath(new URL('./src/components/organism', import.meta.url)),
      '@pages': fileURLToPath(new URL('./src/components/pages', import.meta.url)),
      '@stores': fileURLToPath(new URL('./src/stores', import.meta.url)),
      '@core': fileURLToPath(new URL('./src/core', import.meta.url)),
      '@composables': fileURLToPath(new URL('./src/core/composables', import.meta.url)),
      '@types': fileURLToPath(new URL('./src/types', import.meta.url))
    },
  },
  server: {
    open: true
  }
})

import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  base: '/newmedia/2025/genz_workplace_quiz/',  // '/newmedia/2025/genz_workplace_quiz/' '/test/genz_workplace_quiz/'
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  optimizeDeps: {
    include: ['vue-scrollto'] // 👈 強制處理這個套件
  }
})

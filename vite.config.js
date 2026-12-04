import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? './' : '/',
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        magazine: resolve(root, 'magazine.html'),
      },
    },
  },
})

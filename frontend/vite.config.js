import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { RAXWO_DEV_API_TARGET } = loadEnv(mode, import.meta.dirname, 'RAXWO_DEV_')

  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss()
    ],
    server: {
      port: 3000,
      proxy: {
        '/api': {
          target: RAXWO_DEV_API_TARGET || 'http://localhost:5050',
          changeOrigin: true
        }
      }
    }
  }
})

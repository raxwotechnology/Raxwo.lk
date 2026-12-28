import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { companyJobsApi } from './src/seo.mjs'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { RAXWO_DEV_API_TARGET, VITE_RAXWO_API_BASE_URL } = loadEnv(mode, import.meta.dirname, ['RAXWO_DEV_', 'VITE_RAXWO_API_BASE_URL'])

  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'raxwo-public-jobs-seo',
        transformIndexHtml() {
          // Tell the Express SEO handler when the built app uses the existing public feed.
          if (VITE_RAXWO_API_BASE_URL?.replace(/\/+$/, '') === companyJobsApi) {
            return [{ tag: 'meta', attrs: { name: 'raxwo-public-jobs', content: 'enabled' } }]
          }
        },
      },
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

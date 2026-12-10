// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const configuredApiBaseUrl = loadEnv(mode, process.cwd(), '').VITE_API_BASE_URL?.trim()

  if (!configuredApiBaseUrl) {
    throw new Error(`VITE_API_BASE_URL is not configured for the ${mode} environment.`)
  }

  let apiBaseUrl: URL
  try {
    apiBaseUrl = new URL(configuredApiBaseUrl)
  } catch {
    throw new Error('VITE_API_BASE_URL must be a valid absolute URL.')
  }

  if (mode !== 'development' && apiBaseUrl.protocol !== 'https:') {
    throw new Error(`VITE_API_BASE_URL must use HTTPS for the ${mode} environment.`)
  }

  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: '0.0.0.0',
      port: 5174,
      strictPort: true,
      proxy: {
        '/api': {
          target: apiBaseUrl.origin,
          changeOrigin: true,
        },
      },
    },
  }
})

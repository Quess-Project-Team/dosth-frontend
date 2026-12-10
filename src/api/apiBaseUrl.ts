const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

if (!configuredApiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is not configured.')
}

let apiBaseUrl: URL

try {
  apiBaseUrl = new URL(configuredApiBaseUrl)
} catch {
  throw new Error('VITE_API_BASE_URL must be a valid absolute URL.')
}

if (
  !['http:', 'https:'].includes(apiBaseUrl.protocol) ||
  apiBaseUrl.username ||
  apiBaseUrl.password ||
  !['/', '/api/v1', '/api/v1/'].includes(apiBaseUrl.pathname) ||
  apiBaseUrl.search ||
  apiBaseUrl.hash
) {
  throw new Error('VITE_API_BASE_URL must be an HTTP(S) origin, optionally followed by /api/v1.')
}

const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(apiBaseUrl.hostname)

if (apiBaseUrl.protocol !== 'https:' && !(import.meta.env.MODE === 'development' && isLocalHost)) {
  throw new Error('VITE_API_BASE_URL must use HTTPS outside local development.')
}

export const API_BASE_URL = import.meta.env.DEV ? '' : apiBaseUrl.origin

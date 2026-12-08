import axios, { type InternalAxiosRequestConfig } from 'axios'
import { API_BASE_URL } from './apiBaseUrl'
import { tokenStorage } from '../utils/tokenStorage'
import { ENDPOINTS } from './endpoints'
import type { AdminTokenResponse } from '../types/auth.types'

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    adminRefreshAttempted?: boolean
  }
}

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

const unauthenticatedAuthEndpoints = [
  ENDPOINTS.auth.adminLogin,
  ENDPOINTS.auth.enrollAdminTotp,
  ENDPOINTS.auth.verifyAdminTotpEnrollment,
  ENDPOINTS.auth.verifyAdminTotp,
  ENDPOINTS.auth.verifyAdminRecovery,
  ENDPOINTS.auth.refresh,
]

function isUnauthenticatedEndpoint(url?: string): boolean {
  if (!url) return false
  return unauthenticatedAuthEndpoints.some((endpoint) => url.includes(endpoint))
}

axiosClient.interceptors.request.use((config) => {
  if (isUnauthenticatedEndpoint(config.url)) {
    config.headers.delete('Authorization')
    return config
  }

  const token = tokenStorage.getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshInFlight: Promise<string> | null = null

axiosClient.interceptors.response.use(
  (res) => res,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error)

    const request = error.config as InternalAxiosRequestConfig | undefined
    const isUnauthorized = error.response?.status === 401
    const isAuthRequest = isUnauthenticatedEndpoint(request?.url)

    if (isUnauthorized && request && !isAuthRequest && !request.adminRefreshAttempted) {
      const refreshToken = tokenStorage.getRefreshToken()
      if (!refreshToken) {
        tokenStorage.clear()
        if (!import.meta.env.DEV && !window.location.pathname.includes('/login')) {
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }

      request.adminRefreshAttempted = true
      try {
        if (!refreshInFlight) {
          refreshInFlight = axios
            .post<AdminTokenResponse>(
              `${API_BASE_URL}${ENDPOINTS.auth.refresh}`,
              { refreshToken },
              { headers: { 'Content-Type': 'application/json' } },
            )
            .then(({ data }) => {
              if (!data.accessToken || !data.refreshToken) {
                throw new Error('The refresh endpoint returned invalid tokens.')
              }
              tokenStorage.setAdminTokens(data.accessToken, data.refreshToken)
              return data.accessToken
            })
            .finally(() => {
              refreshInFlight = null
            })
        }

        const accessToken = await refreshInFlight
        request.headers.Authorization = `Bearer ${accessToken}`
        return axiosClient.request(request)
      } catch (refreshError) {
        tokenStorage.clear()
        if (!import.meta.env.DEV && !window.location.pathname.includes('/login')) {
          window.location.href = '/login'
        }
        return Promise.reject(refreshError)
      }
    }

    if (
      isUnauthorized &&
      !import.meta.env.DEV &&
      !window.location.pathname.includes('/login')
    ) {
      tokenStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default axiosClient
